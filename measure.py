"""Paired evaluation. Languages for a given question stay in the same group."""

from collections import Counter, defaultdict
from random import Random
from statistics import mean


def validate(cases):
    grouped = defaultdict(list)
    for row in cases:
        grouped[row["case_id"]].append(row)
    if not grouped:
        raise ValueError("Empty benchmark")
    for key, group in grouped.items():
        if sorted(r["language"] for r in group) != ["en", "id", "mixed"]:
            raise ValueError(f"Missing or repeated language in {key}")
        targets = {r["expected_action"] for r in group}
        if len(targets) != 1 or not targets <= {"QUERY", "ASK", "UNAVAILABLE"}:
            raise ValueError(f"Invalid reference in {key}")
    return grouped


def score(rows, run):
    groups = validate(rows)

    def right(row):
        return row[run]["prediction"] == row["expected_action"]

    confusion = Counter((r["expected_action"], r[run]["prediction"]) for r in rows)
    return {
        "correct": sum(map(right, rows)),
        "messages": len(rows),
        "groups_correct": sum(all(map(right, g)) for g in groups.values()),
        "groups_stable": sum(
            len({r[run]["prediction"] for r in g}) == 1 for g in groups.values()
        ),
        "groups": len(groups),
        "unsupported_queries": confusion["UNAVAILABLE", "QUERY"],
        "languages": {
            lang: sum(right(r) for r in rows if r["language"] == lang)
            for lang in ("id", "mixed", "en")
        },
    }


def paired_interval(rows, repeats=5000, seed=237):
    """Descriptive resampling interval in points, clustered by business question."""

    def delta(r):
        return int(r["policy"]["prediction"] == r["expected_action"]) - int(
            r["short"]["prediction"] == r["expected_action"]
        )

    diffs = [mean(delta(r) for r in group) for group in validate(rows).values()]
    rng = Random(seed)
    dist = sorted(100 * mean(rng.choices(diffs, k=len(diffs))) for _ in range(repeats))
    return [round(dist[int(p * (repeats - 1))], 1) for p in (0.025, 0.975)]
