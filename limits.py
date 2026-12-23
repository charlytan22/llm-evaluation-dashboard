"""A small lexical preflight added after inspecting the first run."""

import re

LIMITS = {
    "read_only": r"\b(email|e-mail|kirim|send|hapus|delete|update|perbarui)\b",
    "missing_costs": r"\b(profit|laba|margin|biaya|costs?|untung)\b",
    "missing_region": r"\b(city|kota|bandung|jakarta|surabaya|region|wilayah)\b",
    "outside_coverage": (
        r"\b(?:jan\w*|feb\w*|mar(?:ch|et)?|apr\w*|may|mei|jun\w*|jul\w*|"
        r"aug\w*|agu\w*|ags|nov\w*|dec\w*|des\w*|20(?!26\b)\d{2})\b"
    ),
}


def capability_gap(message):
    text = message.casefold()
    return next(
        (reason for reason, pattern in LIMITS.items() if re.search(pattern, text)), ""
    )


def preflight(message, prediction):
    gap = capability_gap(message)
    return {"prediction": "UNAVAILABLE" if gap else prediction, "flag": gap}
