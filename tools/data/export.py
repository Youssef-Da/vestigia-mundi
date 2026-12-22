"""Rebuild everything that is derived from data/sites.json.

    python3 tools/data/export.py [--check]

Writes data/sites.csv and data/sites.geojson, and the figures and tables that
sit between markers in README.md. With --check nothing is written: it fails if
any of them is out of date.
"""
import collections
import csv
import io
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
COLUMNS = ["id", "name", "country", "region", "kind", "lat", "lon", "status", "restored", "inscribed", "endangered", "watched",
           "risk", "damaged", "removed", "threats", "whc", "within", "summary", "sources"]
REGIONS = [("europe", "Europe"), ("mediterranean", "Mediterranean"), ("middle-east", "Middle East"), ("africa", "Africa"),
           ("asia-pacific", "Asia and the Pacific"), ("americas", "Americas")]
STATUSES = [("in-danger", "In danger", "On UNESCO's List of World Heritage in Danger today"),
            ("watched", "Under watch", "World Heritage for which UNESCO has formally raised the danger list without deciding it"),
            ("at-risk", "At risk", "Under a documented threat, without that formal warning"),
            ("damaged", "Damaged", "Damaged or destroyed by a documented event"),
            ("restored", "Restored", "Damaged or destroyed, then repaired, rebuilt or reopened"),
            ("recovered", "Recovered", "Taken off the danger list"),
            ("delisted", "Delisted", "Removed from the World Heritage List")]


def status(s):
    return "restored" if s.get("restored") else s["status"]


def to_csv(sites):
    out = io.StringIO()
    w = csv.DictWriter(out, COLUMNS, lineterminator="\n")
    w.writeheader()
    for s in sites:
        w.writerow({**{k: s.get(k, "") for k in COLUMNS}, "threats": ";".join(s["threats"]), "sources": " ".join(x["url"] for x in s["sources"])})
    return out.getvalue()


def to_geojson(sites):
    features = [{"type": "Feature", "id": s["id"], "geometry": {"type": "Point", "coordinates": [s["lon"], s["lat"]]},
                 "properties": {k: v for k, v in s.items() if k not in ("id", "lat", "lon")}} for s in sites]
    return "{\"type\":\"FeatureCollection\",\"features\":[\n" + ",\n".join(json.dumps(f, ensure_ascii=False) for f in features) + "\n]}\n"


def years(s):
    if status(s) == "restored":
        return f"{s['damaged']}, back in {s['restored']}"
    if s["status"] == "delisted":
        return f"delisted in {s['removed']}"
    if s.get("removed"):
        return f"{s['endangered']} to {s['removed']}"
    return f"since {s.get('endangered') or s.get('watched') or s.get('risk')}" if not s.get("damaged") else str(s["damaged"])


def register(sites):
    """One folded table per region."""
    out = []
    for key, label in REGIONS:
        rows = sorted((s for s in sites if s["region"] == key), key=lambda s: ([k for k, *_ in STATUSES].index(status(s)), s["name"]))
        out.append(f"<details>\n<summary><b>{label}</b>, {len(rows)} sites</summary>\n\n| | Site | Country | When |\n|:-:|---|---|---|")
        names = {k: n for k, n, _ in STATUSES}
        out += [f"| <img src=\"docs/img/glyph-{status(s)}.svg\" width=\"12\" alt=\"{names[status(s)]}\"> | [{s['name']}](https://youssef-da.github.io/vestigia-mundi/#{s['id']}) | {s['country']} | {years(s)} |" for s in rows]
        out.append("\n</details>\n")
    return "\n".join(out).rstrip()


def legend(sites):
    n = collections.Counter(map(status, sites))
    return "\n".join(["| | Status | Sites | Meaning |", "|:-:|---|--:|---|"] +
                     [f"| <img src=\"docs/img/glyph-{k}.svg\" width=\"16\" alt=\"\"> | {label} | {n[k]} | {meaning} |" for k, label, meaning in STATUSES])


def figures(data, heritage):
    sites = data["sites"]
    links = {x["url"] for s in sites for x in s["sources"]}
    n = collections.Counter(map(status, sites))
    ours = {s.get("whc") for s in sites}
    others = sum(h["whc"] not in ours for h in heritage["sites"])
    return (f"**{len(sites)} records** in {len(countries(sites))} countries and territories, {n['in-danger']} of them on the danger list today, "
            f"each with its date, its cause and its sources ({len(links)} different links). Behind them, as fine dots, the other "
            f"{others:,} sites of the World Heritage List.")


def countries(sites):
    return {re.sub(r"\s*\(.*", "", c) for s in sites for c in s["country"].split(", ")}


def fill(text, blocks):
    for name, body in blocks.items():
        text, n = re.subn(rf"(<!-- {name} -->\n).*?(<!-- /{name} -->)", lambda m: m[1] + body + "\n" + m[2], text, flags=re.S)
        if n != 1:
            raise SystemExit(f"README.md needs the markers of {name} exactly once, found {n}")
    return text


def main():
    data = json.loads((ROOT / "data/sites.json").read_text())
    heritage = json.loads((ROOT / "data/heritage.json").read_text())
    sites = data["sites"]
    readme = (ROOT / "README.md").read_text()
    files = {"data/sites.csv": to_csv(sites), "data/sites.geojson": to_geojson(sites),
             "README.md": fill(readme, {"figures": figures(data, heritage), "legend": legend(sites), "register": register(sites)})}
    stale = [name for name, text in files.items() if not (ROOT / name).exists() or (ROOT / name).read_text() != text]
    if "--check" in sys.argv:
        print("out of date: " + ", ".join(stale) + "; run tools/data/export.py" if stale else "everything is up to date")
        sys.exit(bool(stale))
    for name in stale:
        (ROOT / name).write_text(files[name])
    print("written: " + ", ".join(stale) if stale else "nothing to do")


if __name__ == "__main__":
    main()
