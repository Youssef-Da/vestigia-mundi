"""Build data/heritage.json: every World Heritage site, from Wikidata.

    python3 tools/heritage/build.py

Wikidata is used because UNESCO's own feed sits behind a bot challenge.
Sites are keyed by their UNESCO number (P757). A site made of several
components appears on Wikidata as several items; the one whose label is
closest to the site name and has coordinates wins.
"""
import json
import pathlib
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[2]
QUERY = """
SELECT ?whc ?itemLabel ?coord ?countryLabel ?image WHERE {
  ?item wdt:P757 ?whc .
  ?item wdt:P625 ?coord .
  OPTIONAL { ?item wdt:P17 ?country . }
  OPTIONAL { ?item wdt:P18 ?image . }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
"""


def fetch():
    url = "https://query.wikidata.org/sparql?" + urllib.parse.urlencode({"query": QUERY, "format": "json"})
    req = urllib.request.Request(url, headers={"User-Agent": "vestigia-mundi-builder/1.0 (https://github.com/Youssef-Da/vestigia-mundi)"})
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.load(r)["results"]["bindings"]


def main():
    sites = {}
    for b in fetch():
        whc = b["whc"]["value"].strip()
        # Components carry suffixes such as 1234-001; keep the base number.
        base = whc.split("-")[0].split("bis")[0].split("ter")[0].strip()
        if not base.isdigit():
            continue
        try:
            lon, lat = map(float, b["coord"]["value"].removeprefix("Point(").removesuffix(")").split())
        except ValueError:  # unknown value
            continue
        entry = sites.setdefault(int(base), {"countries": set()})
        if "countryLabel" in b:
            entry["countries"].add(b["countryLabel"]["value"])
        is_main = whc == base
        better = "name" not in entry or (is_main and not entry.get("main"))
        if better:
            entry.update(name=b["itemLabel"]["value"], lat=round(lat, 3), lon=round(lon, 3), main=is_main)
        if "image" in b and ("image" not in entry or better):
            entry["image"] = urllib.parse.unquote(b["image"]["value"].rsplit("/", 1)[1])

    out = []
    for whc, e in sorted(sites.items()):
        row = {"whc": whc, "name": e["name"], "country": ", ".join(sorted(e["countries"])) or "—",
               "lat": e["lat"], "lon": e["lon"]}
        if "image" in e:
            row["image"] = e["image"]
        out.append(row)
    path = ROOT / "data" / "heritage.json"
    path.write_text(json.dumps({"source": "Wikidata (P757, UNESCO World Heritage Site ID)", "sites": out},
                               ensure_ascii=False, separators=(",", ":")) + "\n")
    print(f"{len(out)} sites -> {path.relative_to(ROOT)} ({path.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
