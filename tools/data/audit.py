"""Compare data/sites.json with the outside world.

    python3 tools/data/audit.py coordinates    distance to the point UNESCO and Wikipedia give
    python3 tools/data/audit.py links          every source, one request at a time

Nothing is changed: the output is a list for a person to look at. Large parks and
serial sites have no single right point, and some newspapers answer 403 to any
script, so a line here is a question and not an error.
"""
import json
import math
import pathlib
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[2]
AGENT = "Mozilla/5.0 (compatible; heritage-atlas-audit/1.0)"
FAR_KM = {"cultural": 2, "mixed": 25, "natural": 25}


def fetch(url, tries=4):
    """Status and body; waits when the server asks to slow down."""
    url = urllib.parse.quote(url, safe=":/?#[]@!$&'()*+,;=%~")
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": AGENT}), timeout=30) as r:
                return r.status, r.read(3_000_000)
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == tries - 1:
                return e.code, b""
            time.sleep(int(e.headers.get("Retry-After") or 0) + 10 * (i + 1))
        except (OSError, ValueError) as e:
            return type(e).__name__, b""


def km(a, b):
    lat1, lon1, lat2, lon2 = map(math.radians, (*a, *b))
    h = math.sin((lat2 - lat1) / 2) ** 2 + math.cos(lat1) * math.cos(lat2) * math.sin((lon2 - lon1) / 2) ** 2
    return 12742 * math.asin(math.sqrt(h))


def wikipedia_points(titles):
    points = {}
    for i in range(0, len(titles), 50):
        q = {"action": "query", "format": "json", "formatversion": 2, "redirects": 1, "prop": "coordinates", "colimit": "max",
             "titles": "|".join(titles[i:i + 50])}
        code, body = fetch("https://en.wikipedia.org/w/api.php?" + urllib.parse.urlencode(q))
        if code != 200:
            raise SystemExit(f"Wikipedia answered {code}")
        j = json.loads(body)["query"]
        alias = {r["from"]: r["to"] for r in j.get("normalized", []) + j.get("redirects", [])}
        found = {p["title"]: p.get("coordinates") for p in j["pages"]}
        for t in titles[i:i + 50]:
            end = t
            for _ in range(5):
                end = alias.get(end, end)
            if found.get(end):
                points[t] = (found[end][0]["lat"], found[end][0]["lon"])
        time.sleep(1.5)
    return points


def coordinates(sites):
    read = lambda name: json.loads((ROOT / "data" / name).read_text())
    parts = read("parts.json")["parts"]
    unesco = {h["whc"]: [(h["lat"], h["lon"])] + [tuple(p[:2]) for p in parts.get(str(h["whc"]), [])] for h in read("heritage.json")["sites"]}
    wiki = wikipedia_points(sorted({s["wiki"] for s in sites}))
    far = 0
    for s in sites:
        here = (s["lat"], s["lon"])
        near = [min(km(here, p) for p in unesco[s["whc"]])] if s.get("whc") in unesco else []
        near += [km(here, wiki[s["wiki"]])] if s["wiki"] in wiki else []
        if not near:
            print(f"{s['id']:28} no reference point")
        elif min(near) > FAR_KM[s["kind"]]:
            far += 1
            print(f"{s['id']:28} {min(near):7.1f} km from the nearest reference")
    print(f"{len(sites)} records, {far} to look at")


def links(sites):
    seen = {}
    for s in sites:
        for x in s["sources"]:
            if x["url"] not in seen:
                seen[x["url"]] = fetch(x["url"])[0]
                time.sleep(0.5)
            if seen[x["url"]] != 200:
                print(f"{s['id']:28} {seen[x['url']]} {x['url']}", flush=True)
    print(f"{len(seen)} links, {sum(c != 200 for c in seen.values())} to look at")


if __name__ == "__main__":
    jobs = {"coordinates": coordinates, "links": links}
    if len(sys.argv) != 2 or sys.argv[1] not in jobs:
        raise SystemExit(__doc__)
    jobs[sys.argv[1]](json.loads((ROOT / "data/sites.json").read_text())["sites"])
