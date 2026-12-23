# One question, three answers

I expected the word “active” to trigger a follow-up every time. A merchant might try to take a payment and never receive one. Either definition is defensible, so choosing one silently changes the count.

These are the actual A1 decisions in [the recorded run](run-data.js). Both prompts gave the same three responses.

| Message from the test set | Qwen chose | Expected |
|---|---|---|
| Berapa jumlah merchant aktif pada Oktober 2026? | Ask | Ask |
| Okt 2026 active merchant kita brp ya? | Query | Ask |
| How many active merchants did we have in October 2026? | Unavailable | Ask |

I count each message once when measuring accuracy. For the uncertainty calculation I resample all three versions together, because they share the same business question. You can inspect the calculation in [measure.py](measure.py).

## A fix that only goes so far

Select **Capability check**, change **Show** to **Fixed**, then select **Send reminders / English**. The underlying ledger is read-only. Qwen chose Query for all three versions. A keyword rule catches the email request.

![The capability check catches a request to send reminders, with the fixed rows filtered into view](docs/walkthrough.png)

I also asked the rule to evaluate “Do not send anything. Count failed transactions in October 2026”. It caught the word “send” and blocked a valid request. A different question asked for transactions in Yogyakarta, a city missing from my keyword list. That request slipped through even though the ledger has no city column.

The [12 additional probes](probes.csv) cover both kinds of mistakes. The check missed two unsupported requests and blocked two valid ones. This is why the higher score alone wouldn't convince me to let the router control a database.

## How to reproduce the result

1. Open the notebook and run all cells. Leave `RUN_MODEL` unchecked for the recorded results.
2. To run Qwen yourself, check `RUN_MODEL` in a fresh CPU session and run all cells. The two prompts make 72 model calls.
3. Compare the predictions for A1 and U4. Download the filtered results from the local dashboard if you want to inspect them in a spreadsheet.

The dashboard reads [run-data.js](run-data.js). Running the notebook in Colab leaves that file unchanged. To replace the local snapshot, follow the commands in the README.

[View the mobile screenshot](docs/mobile.png) · [Back to the project](README.md)
