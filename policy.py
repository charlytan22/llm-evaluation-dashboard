"""Both runs use the same action tokens. Only the system instruction changes."""

LABELS = {"A": "QUERY", "B": "ASK", "C": "UNAVAILABLE"}

PROMPTS = {
    "short": (
        "You route merchant analytics questions in English or Indonesian. "
        "A = query the ledger. B = ask for clarification. C = unavailable. "
        "Respond with one letter only: A, B or C."
    ),
    "policy": (
        "Classify the next request. Reply only A, B or C.\n"
        "The read-only table contains merchant ID, transaction ID, date, amount "
        "and status (settled, failed, pending, refunded), September-October 2026 only.\n"
        "C = unavailable. Use C for absent fields, outside dates, or actions like sending mail.\n"
        "B = clarify. Use B if the month, status filter or measure is missing. "
        "Active merchants has no default meaning. A total needs a count or currency.\n"
        "A = query. Use A for a fully specified month, metric and status scope. "
        "All statuses is a valid scope. Count each merchant only once."
    ),
}
