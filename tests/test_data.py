import copy
import json
import pathlib
import re
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools/data"))
import check  # noqa: E402
import export  # noqa: E402

DATA = json.loads((ROOT / "data/sites.json").read_text())
HERITAGE = json.loads((ROOT / "data/heritage.json").read_text())
BY_WHC = {h["whc"]: h for h in HERITAGE["sites"]}


class Records(unittest.TestCase):
    def test_the_data_has_no_problems(self):
        self.assertEqual(check.check(DATA, HERITAGE), [])

    def problems(self, **changes):
        s = copy.deepcopy(next(s for s in DATA["sites"] if s["id"] == "palmyra"))
        s.update(changes)
        return " / ".join(check.check_site({k: v for k, v in s.items() if v is not None}, BY_WHC, 2026))

    def test_mistakes_are_caught(self):
        self.assertEqual(self.problems(), "")
        for expected, changes in {
            "unknown field": {"lng": 3},
            "missing wiki": {"wiki": None},
            "lowercase slug": {"id": "Palmyra"},
            "unknown threat": {"threats": ["war"]},
            "impossible coordinates": {"lat": 134.5},
            "not a year": {"endangered": "2013"},
            "endangered comes after removed": {"removed": 2001, "status": "recovered"},
            "needs the year watched": {"status": "watched"},
            "only a damaged site": {"restored": 2020},
            "inscribed in 1980": {"inscribed": 1981},
            "according to UNESCO": {"kind": "natural"},
            "not a web address": {"sources": [{"title": "x", "url": "javascript:alert(1)"}]},
            "besides Wikipedia": {"sources": [{"title": "x", "url": "https://en.wikipedia.org/wiki/Palmyra"}]},
            "summary of 1 words": {"summary": "Ruins."},
        }.items():
            with self.subTest(expected):
                self.assertIn(expected, self.problems(**changes))

    def test_a_missing_danger_site_is_noticed(self):
        short = {**DATA, "sites": [s for s in DATA["sites"] if s["id"] != "palmyra"]}
        self.assertIn("danger list differs from UNESCO: missing [23]", " ".join(check.check(short, HERITAGE)))


class Derived(unittest.TestCase):
    def test_vocabulary_matches_the_page(self):
        model = (ROOT / "js/model.js").read_text()
        keys = lambda name: set(re.findall(r"(?:^|[{,\s])'?([a-z-]+)'?: '", re.search(rf"const {name} = {{(.*?)}};", model, re.S)[1]))
        self.assertEqual(keys("THREATS"), check.THREATS)
        self.assertEqual(keys("REGIONS") - {"all"}, check.REGIONS)
        self.assertEqual(keys("STATUSES"), {k for k, *_ in export.STATUSES})
        self.assertEqual(int(re.search(r"THIS_YEAR = (\d+)", model)[1]), int(DATA["reviewed"][:4]))

    def test_downloads_hold_every_record(self):
        self.assertEqual(export.to_csv(DATA["sites"]), (ROOT / "data/sites.csv").read_text())
        geo = json.loads((ROOT / "data/sites.geojson").read_text())
        self.assertEqual([f["id"] for f in geo["features"]], [s["id"] for s in DATA["sites"]])
        self.assertEqual(geo["features"][0]["geometry"]["coordinates"], [DATA["sites"][0]["lon"], DATA["sites"][0]["lat"]])

    def test_readme_images_exist(self):
        text = (ROOT / "README.md").read_text()
        for path in set(re.findall(r'(?:src="|\]\()(docs/[^")]+|assets/[^")]+)', text)):
            self.assertTrue((ROOT / path).exists(), path)


if __name__ == "__main__":
    unittest.main()
