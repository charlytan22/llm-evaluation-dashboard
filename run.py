"""Regenerate the two recorded runs and the static review data."""

import csv
import json
from pathlib import Path

from limits import capability_gap, preflight
from measure import paired_interval, score, validate
from policy import LABELS, PROMPTS
from qwen import MODEL, REVISION, LocalQwen

ROOT = Path(__file__).resolve().parent


def compare(cases, model, progress=False):
    validate(cases)
    evaluated = []
    for i, case in enumerate(cases):
        row = dict(case)
        for variant, prompt in PROMPTS.items():
            row[variant] = model.classify(prompt, case["message"], LABELS)
        evaluated.append(row)
        if progress:
            print(f"{i + 1} / {len(cases)}", flush=True)
    return evaluated


def check_probes():
    with (ROOT / "probes.csv").open(encoding="utf-8-sig", newline="") as source:
        probes = list(csv.DictReader(source))
    missed = blocked = 0
    for probe in probes:
        gap = capability_gap(probe["message"])
        expected = bool(int(probe["should_block"]))
        missed += int(expected and not gap)
        blocked += int(not expected and bool(gap))
    return {"count": len(probes), "missed": missed, "blocked": blocked}


def report(rows):
    for row in rows:
        row["guard"] = preflight(row["message"], row["policy"]["prediction"])
    return {
        "model": MODEL,
        "revision": REVISION,
        "prompts": PROMPTS,
        "summary": {name: score(rows, name) for name in [*PROMPTS, "guard"]},
        "interval": paired_interval(rows),
        "probes": check_probes(),
        "cases": rows,
    }


if __name__ == "__main__":
    with (ROOT / "cases.csv").open(encoding="utf-8-sig", newline="") as file:
        cases = list(csv.DictReader(file))
    result = report(compare(cases, LocalQwen(), progress=True))
    payload = json.dumps(result, ensure_ascii=False, indent=2, allow_nan=False)
    (ROOT / "run-data.js").write_text(
        "window.RUN = " + payload + ";\n", encoding="utf-8"
    )
    print(result["summary"], result["interval"])
