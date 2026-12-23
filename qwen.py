"""One-token, constrained routing using Qwen on a CPU. No API key required."""

import os
import shutil
import time
import urllib.request
from hashlib import sha256
from pathlib import Path

MODEL = "onnx-community/Qwen2.5-0.5B-Instruct"
REVISION = "22942cb7d7ba4cc81bb4673549ca4d4614469b5e"
DIGESTS = {
    "tokenizer.json": "a8506e7111b80c6d8635951a02eab0f4e1a8e4e5772da83846579e97b16f61bf",
    "onnx/model_int8.onnx": "41834041ab1b29eff9fc592f1a29a1844133aea35832ea9fa91682be13016100",
}


def digest(path):
    h = sha256()
    with open(path, "rb") as f:
        for buf in iter(lambda: f.read(1024 * 1024), b""):
            h.update(buf)
    return h.hexdigest()


def model_files(cache):
    """Pin both the revision and the bytes before passing files to the runtime."""
    directory = Path(cache).expanduser()
    directory.mkdir(exist_ok=True, parents=True)
    for name, checksum in DIGESTS.items():
        target = directory / Path(name).name
        if not target.exists():
            tmp = target.with_suffix(".partial")
            url = f"https://huggingface.co/{MODEL}/resolve/{REVISION}/{name}"
            with urllib.request.urlopen(url, timeout=180) as src, tmp.open("wb") as dst:
                shutil.copyfileobj(src, dst, length=1024 * 1024)
            if digest(tmp) != checksum:
                raise ValueError(f"Download failed integrity check for {name}")
            tmp.replace(target)
        elif digest(target) != checksum:
            raise ValueError(f"Unexpected file in model cache: {target.name}")
    return directory


class LocalQwen:
    """Compare next-token logits for a finite list of one-token answers."""

    def __init__(self, cache=None):
        import numpy as np
        import onnxruntime as ort
        from tokenizers import Tokenizer

        folder = model_files(
            cache or os.getenv("QWEN_CACHE", "~/.cache/qwen-route-int8")
        )
        options = ort.SessionOptions()
        options.intra_op_num_threads = min(os.cpu_count() or 1, 4)
        options.inter_op_num_threads = 1
        options.log_severity_level = 3
        options.enable_cpu_mem_arena = False
        self.session = ort.InferenceSession(
            str(folder / "model_int8.onnx"), options, providers=["CPUExecutionProvider"]
        )
        self.tokenizer = Tokenizer.from_file(str(folder / "tokenizer.json"))
        self.past = {
            i.name: np.empty((1, 2, 0, 64), dtype=np.float32)
            for i in self.session.get_inputs()
            if i.name.startswith("past_key_values.")
        }

    def classify(self, policy, message, options):
        import numpy as np

        if not message.strip() or len(message) > 500 or "<|" in message:
            raise ValueError("Use a nonempty question of up to 500 plain characters.")
        prompt = (
            f"<|im_start|>system\n{policy}<|im_end|>\n"
            f"<|im_start|>user\n{message}<|im_end|>\n<|im_start|>assistant\n"
        )
        ids = np.asarray([self.tokenizer.encode(prompt).ids], dtype=np.int64)
        letters = [
            self.tokenizer.encode(c, add_special_tokens=False).ids for c in options
        ]
        if any(len(t) != 1 for t in letters):
            raise ValueError("Each answer must map to exactly one token")
        if ids.size > 768:
            raise ValueError("Prompt exceeds the demo memory budget")
        feed = {
            **self.past,
            "input_ids": ids,
            "attention_mask": np.ones_like(ids),
            "position_ids": np.arange(ids.size, dtype=np.int64)[None, :],
        }
        start = time.perf_counter()
        output = self.session.run(["logits"], feed)[0]
        elapsed = (time.perf_counter() - start) * 1000
        scores = output[0, -1, [x[0] for x in letters]].astype(float)
        weights = np.exp(scores - scores.max())
        result = dict(zip(options.values(), (weights / weights.sum()).tolist()))
        return {
            "prediction": max(result, key=result.get),
            "weights": {k: round(v, 6) for k, v in result.items()},
            "tokens": int(ids.size),
            "runtime_ms": round(elapsed, 2),
        }
