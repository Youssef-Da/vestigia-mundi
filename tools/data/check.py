"""Check data/sites.json without a network: shape, vocabulary, years, places and sources.

    python3 tools/data/check.py

Prints every problem and exits with an error if there is any.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
FIRST_YEAR = 1979
REGIONS = {"europe", "mediterranean", "middle-east", "africa", "asia-pacific", "americas"}
THREATS = {"conflict", "looting", "development", "climate", "earthquake", "fire", "neglect", "tourism", "poaching", "extraction"}
KINDS = {"cultural", "natural", "mixed"}
# The field that holds the year of each status.
YEAR_OF = {"in-danger": "endangered", "watched": "watched", "at-risk": "risk", "damaged": "damaged",
           "recovered": "removed", "delisted": "removed"}
TEXT = {"id", "name", "country", "region", "status", "wiki", "kind", "summary"}
YEARS = {"inscribed", "endangered", "watched", "risk", "damaged", "removed", "restored"}
FIELDS = TEXT | YEARS | {"lat", "lon", "threats", "whc", "within", "sources"}


def check_site(s, heritage, this_year):
    """Problems of one record, as a list of sentences."""
    bad = [f"unknown field {k}" for k in s.keys() - FIELDS]
    bad += [f"missing {k}" for k in sorted(TEXT | {"lat", "lon", "threats", "sources"}) if not s.get(k) and s.get(k) != 0]
    if bad:
        return bad
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", s["id"]) or s["id"].startswith("whc-"):
        bad.append("the id must be a lowercase slug and not start with whc-")
    for field, allowed in (("region", REGIONS), ("status", YEAR_OF), ("kind", KINDS)):
        if s[field] not in allowed:
            bad.append(f"unknown {field} {s[field]}")
    bad += [f"unknown threat {t}" for t in s["threats"] if t not in THREATS]
    if not (-90 <= s["lat"] <= 90 and -180 <= s["lon"] <= 180) or (s["lat"], s["lon"]) == (0, 0):
        bad.append("impossible coordinates")

    years = {k: s[k] for k in YEARS if k in s}
    for k, y in years.items():
        low = 1978 if k == "inscribed" else FIRST_YEAR
        if type(y) is not int or not low <= y <= this_year:
            return bad + [f"{k} is not a year between {low} and {this_year}"]
    if YEAR_OF.get(s["status"]) not in years:
        bad.append(f"status {s['status']} needs the year {YEAR_OF.get(s['status'])}")
    if s["status"] == "in-danger" and "removed" in years:
        bad.append("in danger, but has a year of removal")
    if "restored" in years and s["status"] != "damaged":
        bad.append("only a damaged site can be restored")
    for before, after in (("inscribed", "endangered"), ("endangered", "removed"), ("damaged", "restored"), ("inscribed", "removed")):
        if before in years and after in years and years[before] > years[after]:
            bad.append(f"{before} comes after {after}")

    if ("whc" in s) != ("inscribed" in s):
        bad.append("whc and inscribed go together")
    if "whc" in s and "within" in s:
        bad.append("a record is a World Heritage site or part of one, not both")
    if s.get("whc") and s["status"] != "delisted":
        h = heritage.get(s["whc"])
        if not h:
            bad.append(f"whc {s['whc']} is not in heritage.json")
        else:
            if h["year"] != s["inscribed"]:
                bad.append(f"inscribed in {h['year']} according to UNESCO")
            if h["kind"] != s["kind"]:
                bad.append(f"{h['kind']} site according to UNESCO")
            if h.get("danger") and h["danger"] != s.get("endangered"):
                bad.append(f"on the danger list since {h['danger']} according to UNESCO")
    if "within" in s and s["within"] not in heritage:
        bad.append(f"within {s['within']} is not in heritage.json")

    words = len(s["summary"].split())
    if not 12 <= words <= 75:
        bad.append(f"summary of {words} words")
    urls = [x.get("url", "") for x in s["sources"]]
    if any(set(x) != {"title", "url"} or not x["title"].strip() for x in s["sources"]):
        bad.append("every source needs a title and a url, and nothing else")
    bad += [f"not a web address: {u}" for u in urls if not re.match(r"https?://[^\s/]+\.[^\s/]+/", u)]
    if len(set(urls)) != len(urls):
        bad.append("repeated source")
    if all("wikipedia.org" in u for u in urls):
        bad.append("needs a source besides Wikipedia")
    return bad


def check(data, heritage):
    this_year = int(data["reviewed"][:4])
    by_whc = {h["whc"]: h for h in heritage["sites"]}
    problems = []
    seen = {"id": set(), "name": set(), "whc": set()}
    for s in data["sites"]:
        problems += [f"{s.get('id', '?')}: {p}" for p in check_site(s, by_whc, this_year)]
        for k, values in seen.items():
            if s.get(k) in values:
                problems.append(f"{s['id']}: repeated {k}")
            if k in s:
                values.add(s[k])
    listed = {s.get("whc") for s in data["sites"] if s.get("status") == "in-danger"}
    official = {h["whc"] for h in heritage["sites"] if h.get("danger")}
    if official and listed != official:
        problems.append(f"danger list differs from UNESCO: missing {sorted(official - listed)}, extra {sorted(listed - official)}")
    return problems


def main():
    read = lambda name: json.loads((ROOT / "data" / name).read_text())
    data = read("sites.json")
    problems = check(data, read("heritage.json"))
    print("\n".join(problems) if problems else f"{len(data['sites'])} records, no problems")
    sys.exit(bool(problems))


if __name__ == "__main__":
    main()
