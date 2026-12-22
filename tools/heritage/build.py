"""Build data/heritage.json and data/parts.json: the whole World Heritage List.

    python3 tools/heritage/build.py [--cache DIR]

The list itself (names, years, criteria, coordinates and the parts of serial
sites) comes from UNESCO's open data portal, dataset whc001, CC BY-SA 4.0.
Wikidata only adds what UNESCO does not publish openly: a photo on Wikimedia
Commons (P18) and the title of the English Wikipedia article.

A serial site has no single position. UNESCO's own point for it is the average
of all its parts, which can fall in the sea or in another country, so the point
used here is the real part closest to that average. The parts themselves go to
data/parts.json, which the page loads only when it needs them.

--cache keeps the downloads in DIR and reuses them on the next run.
"""
import argparse
import json
import math
import pathlib
import re
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[2]
AGENT = "heritage-atlas-builder/2.0"
UNESCO = "https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/exports/json?select=" + ",".join([
    "id_no", "name_en", "date_inscribed", "danger", "danger_list", "area_hectares", "criteria_txt", "category",
    "states_names", "geo_point_2d", "components_list"])
SPARQL = "https://query.wikidata.org/sparql?format=json&query="
QUERIES = {
    "ids": "SELECT ?item ?whc ?coord WHERE { ?item wdt:P757 ?whc . OPTIONAL { ?item wdt:P625 ?coord . } }",
    "images": "SELECT ?item ?image WHERE { ?item wdt:P757 ?whc ; wdt:P18 ?image . }",
    "articles": "SELECT ?item ?article WHERE { ?item wdt:P757 ?whc . ?article schema:about ?item ; "
                "schema:isPartOf <https://en.wikipedia.org/> . }",
}
# UNESCO uses the formal names of states; the atlas uses the everyday ones.
SHORT = {
    "Bolivia (Plurinational State of)": "Bolivia", "Brunei Darussalam": "Brunei", "Democratic People's Republic of Korea": "North Korea",
    "Congo": "Republic of the Congo",
    "Democratic Republic of the Congo": "DR Congo", "Holy See": "Vatican City", "Iran (Islamic Republic of)": "Iran",
    "Jerusalem (Site proposed by Jordan)": "Palestine (occupied East Jerusalem)",
    "Lao People's Democratic Republic": "Laos", "Micronesia (Federated States of)": "Micronesia",
    "Netherlands (Kingdom of the)": "Netherlands", "Republic of Korea": "South Korea", "Republic of Moldova": "Moldova",
    "Russian Federation": "Russia", "State of Palestine": "Palestine", "Syrian Arab Republic": "Syria", "Türkiye": "Turkey",
    "United Kingdom of Great Britain and Northern Ireland": "United Kingdom", "United Republic of Tanzania": "Tanzania",
    "United States of America": "United States", "Venezuela (Bolivarian Republic of)": "Venezuela", "Viet Nam": "Vietnam",
}
# Positions that UNESCO's data leaves out or gets wrong, checked against Wikipedia and Wikidata.
PLACED = {
    18: (12.032, 39.043),     # Lalibela: UNESCO's longitude is 24 km off
    1003: (34.556, 112.470),  # Longmen Grottoes: 10 km off
    1225: (10.310, -3.563),   # Ruins of Loropéni: 7 km off
    1567: (50.051, 2.686),    # First World War memorial sites: none given, so the Thiepval Memorial
}
# Parts of serial sites whose published position is a plain slip, checked the same way.
PART_FIXES = {
    (208, "Shahr-i-Zuhak"): (34.826, 67.822),  # Bamiyan: longitude given as 66.89
    (1010, "Khor Rori"): (17.042, 54.434),      # Land of Frankincense: one degree too far east
    (598, "Probota"): (47.375, 26.623),        # Churches of Moldavia: placed 66 km to the east
}


def km(a, b):
    """Great-circle distance between two (lat, lon) pairs, in kilometres."""
    la, lo, lb, mo = map(math.radians, (*a, *b))
    h = math.sin((lb - la) / 2) ** 2 + math.cos(la) * math.cos(lb) * math.sin((mo - lo) / 2) ** 2
    return 12742 * math.asin(math.sqrt(min(1, h)))


def download(url, name, cache):
    """GET a JSON document, politely: one retry per minute when the server asks to slow down."""
    path = cache and cache / f"{name}.json"
    if path and path.exists():
        return json.loads(path.read_text())
    for attempt in range(6):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": AGENT}), timeout=180) as r:
                data = json.load(r)
            break
        except urllib.error.HTTPError as e:
            if e.code not in (429, 502, 503, 504) or attempt == 5:
                raise
            print(f"{name}: HTTP {e.code}, waiting a minute")
            time.sleep(60)
    if path:
        path.write_text(json.dumps(data, ensure_ascii=False))
    return data


def base_number(whc):
    """Parts are written 1234-001 and extensions 1234bis: keep the number of the site."""
    m = re.match(r"\s*0*(\d+)", whc)
    return int(m.group(1)) if m else None


def wikidata(cache):
    """{UNESCO number: [item, ...]}, the item for the whole site before the ones for its parts."""
    rows = {k: download(SPARQL + urllib.parse.quote(q), k, cache)["results"]["bindings"] for k, q in QUERIES.items()}
    images, articles = {}, {}
    for b in rows["images"]:
        images.setdefault(b["item"]["value"], urllib.parse.unquote(b["image"]["value"].rsplit("/", 1)[1]))
    for b in rows["articles"]:
        articles[b["item"]["value"]] = urllib.parse.unquote(b["article"]["value"].rsplit("/wiki/", 1)[1]).replace("_", " ")
    out = {}
    for b in rows["ids"]:
        number, item = base_number(b["whc"]["value"]), b["item"]["value"]
        if number is None:
            continue
        m = re.match(r"Point\((\S+) (\S+)\)", b.get("coord", {}).get("value", ""))
        out.setdefault(number, []).append({
            "whole": b["whc"]["value"].strip() == str(number), "image": images.get(item), "wiki": articles.get(item),
            "at": (float(m.group(2)), float(m.group(1))) if m else None, "item": item})
    return out


def pick(items, at, key):
    """The value of `key` from the item for the whole site or, failing that, from the part nearest to `at`."""
    found = [i for i in items if i[key]]
    found.sort(key=lambda i: (not i["whole"], km(i["at"], at) if i["at"] else 1e6, i["item"]))
    return found[0][key] if found else None


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--cache", type=pathlib.Path)
    cache = ap.parse_args().cache
    if cache:
        cache.mkdir(parents=True, exist_ok=True)
    items = wikidata(cache)
    out, parts = [], {}
    for r in sorted(download(UNESCO, "unesco", cache), key=lambda r: int(r["id_no"])):
        whc = int(r["id_no"])
        pieces = [(round(c["latitude"], 3), round(c["longitude"], 3), c["name"]) for c in json.loads(r["components_list"] or "[]")]
        for (number, part), (lat, lon) in PART_FIXES.items():
            if number == whc:
                pieces = [(lat, lon, n) if part in n else (la, lo, n) for la, lo, n in pieces]
        point = r["geo_point_2d"]
        if whc in PLACED:
            at = PLACED[whc]
        elif point:
            at = (point["lat"], point["lon"])
        else:  # take the most central of the parts Wikidata knows
            known = [i["at"] for i in items.get(whc, []) if i["at"]]
            at = min(known, key=lambda p: sum(km(p, q) for q in known))
        row = {"whc": whc, "name": re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", r["name_en"])).strip(),
               "country": ", ".join(sorted(SHORT.get(s, s) for s in r["states_names"] or [])) or "—"}
        if len(pieces) > 1:
            at = min(pieces, key=lambda p: km(p[:2], at))[:2]
            row["parts"] = len(pieces)
            parts[whc] = pieces
        row.update(lat=round(at[0], 3), lon=round(at[1], 3), year=int(str(r["date_inscribed"])[:4]),
                   kind=r["category"].lower(),
                   # The portal leaves the criteria empty for the 17 sites inscribed under criterion (vi) alone.
                   criteria=re.findall(r"[ivx]+", r["criteria_txt"] or "vi"))
        if r["danger"] == "true":
            row["danger"] = int(re.search(r"\d{4}", r["danger_list"]).group())
        if r["area_hectares"]:
            row["ha"] = round(r["area_hectares"]) or round(r["area_hectares"], 2)
        for key in ("image", "wiki"):
            value = pick(items.get(whc, []), at, key)
            if value:
                row[key] = value
        out.append(row)

    def write(name, data):
        path = ROOT / "data" / name
        path.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n")
        print(f"{path.relative_to(ROOT)}: {path.stat().st_size // 1024} KB")

    source = "UNESCO World Heritage List (data.unesco.org, dataset whc001), CC BY-SA 4.0; photos and article titles from Wikidata, CC0"
    write("heritage.json", {"source": source, "sites": out})
    write("parts.json", {"source": source, "parts": parts})
    print(f"{len(out)} sites, {sum(map(len, parts.values()))} parts in {len(parts)} serial sites")


if __name__ == "__main__":
    main()
