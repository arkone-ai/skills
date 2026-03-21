---
covers: Mode B — full LLM model training loops
read-when: User is running PyTorch/JAX training, not just calling an LLM API
skip-when: User is doing prompt engineering or application-level LLM work
last-updated: 2026-03-21
---

## Mode B: Model Training

Use this mode for full LLM training loops (PyTorch, JAX, custom frameworks).

### Modifiable vs. locked

**Modifiable** (only `train.py` or equivalent):
- Model architecture (layers, heads, dimensions, attention pattern)
- Optimizer and hyperparameters
- Batch size, gradient accumulation, learning rate schedules
- Training loop details (precision, gradient clipping)

**Locked** (`prepare.py` or equivalent — never touch):
- Evaluation function and metric
- Dataloader and tokenizer
- Time budget constant
- Sequence length and vocabulary

### Architecture defaults (modern transformer)

| Component | Default | Notes |
|---|---|---|
| Positional encoding | **RoPE** | Apply to Q and K only, not V |
| Attention kernel | **Flash Attention** | Never naive O(T²) |
| KV heads | **GQA** (`n_kv_head < n_head`) | Reduces KV cache size |
| Long sequences | **Sliding window** | Pattern `"SSSL"`: 3 short + 1 full per 4 layers |
| Normalization | **RMSNorm** pre-norm | Before attention/MLP, not after |
| Logit stability | **Softcap** | `tanh(x / 15) * 15` on pre-softmax logits |

**Sliding window pattern guide:**
- `"L"` — full context only; simplest, highest compute; use for short sequences or small models
- `"SSSL"` — 3 local + 1 full per group; balanced default for context > 512 and depth ≥ 4
- Pattern must fit depth: a 4-layer model can't do `"SSSL"` — use `"SL"` instead

### Optimizer: heterogeneous param groups

Do NOT use a single optimizer for all parameters:

| Group | Algorithm | Typical LR |
|---|---|---|
| Transformer matrices (Q, K, V, proj, MLP) | **Muon** | 0.04 |
| Token embeddings | AdamW | 0.6 |
| Output head (lm_head) | AdamW | 0.004 |
| Scalar params (lambdas, biases) | AdamW | 0.05–0.5 |

**Muon steps:** Nesterov momentum → Newton-Schulz orthogonalization (5 iters) → scale to match Adam magnitude → cautious weight decay (only when gradient and param have same sign).

**LR schedule:** linear warmup (0–10%, often skipped) → flat → linear warmdown in final 50% to `FINAL_LR_FRAC × base_lr` (default 0). Muon momentum ramps linearly from 0.85 → 0.95 over first ~300 steps.

### Training loop hygiene

```python
import gc
gc.disable()  # Disable GC during loop — re-enable every ~5000 steps to avoid stalls

# Fast-fail on loss explosion
if loss.item() > 100 or math.isnan(loss.item()):
    raise RuntimeError("loss explosion — log as crash, revert, try lower LR")

# Mixed precision
with torch.autocast("cuda", dtype=torch.bfloat16):
    logits = model(x)

# Gradient accumulation — always
for micro_step in range(accumulation_steps):
    loss = forward()
    (loss / accumulation_steps).backward()
optimizer.step(); optimizer.zero_grad()

# Exclude first ~10 steps from time budget (torch.compile amortization)
if step == 10:
    t0 = time.time()
if time.time() - t0 >= TIME_BUDGET:
    break
```

### Training metric selection

| Metric | Use when |
|---|---|
| **Bits per byte (BPB)** | Comparing runs with different tokenizers or vocab sizes |
| **Perplexity** | Same tokenizer across all runs |
| **Loss (nats)** | Single fixed tokenizer, no vocab changes |

`BPB = (sum of CE losses in nats) / (ln(2) × sum of target bytes)`

### Results log — `results.tsv` (tab-separated, NOT CSV)

```
commit	val_metric	memory_gb	status	description
a1b2c3d	0.9979	44.0	keep	baseline
b2c3d4e	0.9932	44.2	keep	increase matrix LR to 0.05
c3d4e5f	1.0050	44.0	discard	switch to GeLU activation
d4e5f6g	0.0000	0.0	crash	double model width (OOM)
```

**Never commit `results.tsv`. Leave untracked. It is your audit log.**

### Training-specific pitfalls

| Pitfall | Fix |
|---|---|
| Loss explosion (>100 or NaN) | Log as crash, revert, try 2–5× lower LR |
| OOM on baseline | Reduce `DEVICE_BATCH_SIZE` before any architecture changes |
| GC stalls | Disable Python GC at loop start; re-enable every ~5000 steps |
