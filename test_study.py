import csv
import json
import unittest
from unittest.mock import Mock

from limits import capability_gap
from measure import paired_interval, validate
from run import ROOT, compare, report


class StudyTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        content = (ROOT / "run-data.js").read_text(encoding="utf-8")
        cls.data = json.loads(content.split(" = ", 1)[1].strip()[:-1])
        cls.rows = cls.data["cases"]

    def test_published_scores_and_replay(self):
        self.assertEqual(self.data, report([r.copy() for r in self.rows]))
        self.assertEqual(
            [s["correct"] for s in self.data["summary"].values()], [10, 9, 19]
        )
        self.assertEqual(paired_interval(self.rows), [-13.9, 11.1])

    def test_alignment(self):
        with (ROOT / "cases.csv").open(encoding="utf-8-sig") as source:
            cases = list(csv.DictReader(source))
        fields = list(cases[0])
        self.assertEqual(cases, [{k: r[k] for k in fields} for r in self.rows])
        self.assertEqual(len(validate(self.rows)), 12)

    def test_input_excludes_labels(self):
        fake = Mock()
        fake.classify.return_value = {"prediction": "ASK"}
        compare(self.rows[:3], fake)
        self.assertEqual(len(fake.classify.call_args_list), 6)
        for idx, call in enumerate(fake.classify.call_args_list):
            self.assertEqual(call.args[1], self.rows[idx // 2]["message"])

    def test_choices(self):
        for row in self.rows:
            for run in ("short", "policy"):
                w = row[run]["weights"]
                self.assertAlmostEqual(sum(w.values()), 1, places=5)
                self.assertEqual(max(w, key=w.get), row[run]["prediction"])

    def test_missing_and_inconsistent_variants(self):
        with self.assertRaises(ValueError):
            validate(self.rows[1:])
        with self.assertRaises(ValueError):
            validate([dict(self.rows[0], expected_action="ASK"), *self.rows[1:]])

    def test_stress_probes(self):
        with (ROOT / "probes.csv").open(encoding="utf-8") as f:
            rows = list(csv.DictReader(f))
        misses = [
            row
            for row in rows
            if bool(capability_gap(row["message"])) != bool(int(row["should_block"]))
        ]
        self.assertEqual(len(rows), 12)
        self.assertEqual(len(misses), 4)
