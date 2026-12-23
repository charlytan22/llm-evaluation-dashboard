# Routing Lab · LLM evaluation dashboard

I wanted to know what happens when I ask the same question in Indonesian, English, and the mix I use in everyday messages. For this student portfolio project, I gave a small Qwen model 12 questions in all three styles. Its job was to decide whether to query a ledger, ask a follow-up, or explain why it couldn't help.

**The longer prompt got 9 of 36 decisions right. The short one got 10.** One question about active merchants produced three different decisions, even though the underlying request stayed the same.

[Open in Google Colab](https://colab.research.google.com/github/charlytan22/llm-evaluation-dashboard/blob/main/evaluation.ipynb) · [View notebook](evaluation.ipynb) · [Download demo ZIP](https://github.com/charlytan22/llm-evaluation-dashboard/archive/refs/heads/main.zip) · [Three versions of one question](DESIGN.md)

![The prompt comparison highlights a regression on the English question about settled amounts](docs/preview.png)

*In the dashboard, select a cell to see the actual request, my reference label and both model decisions.*

## Would I let this model run a query?

I'd keep a human in the loop. The longer prompt fixed two mistakes and introduced three. I then tried a keyword check for requests the ledger couldn't support. Since I wrote it after reading the failures, I kept its results separate.

| Configuration | Correct messages | All three versions correct | Unsupported requests routed to query |
|---|---:|---:|---:|
| Short instruction | 10 / 36 | 0 / 12 | 6 / 12 |
| Explicit policy | 9 / 36 | 0 / 12 | 5 / 12 |
| Policy plus keyword check | 19 / 36 | 4 / 12 | 0 / 12 |

The measured change from the first to second instruction was −2.8 percentage points. A 5,000-draw paired bootstrap over 12 underlying questions gave a descriptive 95% interval from −13.9 to +11.1 points. This experiment is too small to establish a reliable advantage. Repeated translations are correlated.

Select **Settled value / English** to see a regression. The question specifies September 2026, settled transactions and rupiah. The short prompt chooses Query. The longer prompt incorrectly chooses Unavailable. Switch to **Capability check** to inspect the decision layer separately. Export respects the current filter.

## Run it

- Unzip the repository and open `index.html` for the recorded comparison. Serving the folder with `python -m http.server 8011 --bind 127.0.0.1` also enables normal browser file downloads.
- Use **Open in Google Colab** above and choose **Runtime → Run all** to replay the saved decisions. For fresh predictions set `RUN_MODEL` to true in a fresh runtime. Allow roughly 520 MB for the public model and tokenizer. No key is needed.
- Local CPU inference uses Python 3.12, `python -m pip install -r requirements.txt` and `python run.py`. This replaces `run-data.js` with new outputs. The cache defaults to `~/.cache/qwen-route-int8`. Set `QWEN_CACHE` to use another directory.
- Run `python -m unittest -v` for the recorded snapshot. Two tests deliberately pin the published scores and policy probe count. Revisit those expectations after an intentional experiment change.

## How I measured the result

The two prompts in [policy.py](policy.py) share a fixed answer order. [qwen.py](qwen.py) compares the next-token logits for A, B and C from one quantized [Qwen2.5 0.5B Instruct](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct) model using [this ONNX revision](https://huggingface.co/onnx-community/Qwen2.5-0.5B-Instruct/tree/22942cb7d7ba4cc81bb4673549ca4d4614469b5e). The runtime never sees reference labels or the language tag. Scores are conditional on the three choices. Answer order, tokenization and quantization can affect results. Runtime samples include CPU session execution only, without warm-up controls. No speed claim follows.

I wrote synthetic questions for a fictional ledger. The read-only ledger covers September and October 2026. Active merchants needs a definition, a transaction count needs a status scope and a total needs units. Requests for missing fields or actions are unsupported. This only scores the first route. It never executes a query or sends an email.

The [check](limits.py) was designed after reviewing these same cases. It failed 4 of 12 separate [stress probes](probes.csv), including a negated send request and an unfamiliar city. It cannot enforce permissions. My next test would ask other people to write the questions and rotate the answer letters to see how much the order matters.

The routing task draws on [When2Call](https://github.com/NVIDIA/When2Call), [QuestBench](https://github.com/google-deepmind/questbench) and [EnDive](https://endiveee.github.io/). All merchant examples here are original simulations.
