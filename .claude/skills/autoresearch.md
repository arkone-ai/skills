# Skill: autoresearch

Apply the autonomous AI research methodology to any project that uses LLMs — API routes, prompt iteration, agents, evaluation pipelines, or full model training.

Invoke this skill when the user wants to:
- Build or improve any LLM-powered feature
- Iterate on prompts, context, or model call parameters
- Set up an experiment loop for AI work (training or application-level)
- Apply research-grade discipline to how AI produces and improves outputs

---

## The Universal Structure

Every AI task, regardless of scale, maps to the same three-part structure:

| Role | LLM Application | Model Training |
|---|---|---|
| **Modifiable** | Prompt text, system instructions, context structure, retrieval logic, response schema, model params | `train.py` — architecture, optimizer, hyperparameters |
| **Locked** | Evaluation function, ground-truth test set, metric definition, response parser | `prepare.py` — dataloader, tokenizer, `evaluate_bpb()` |
| **Findings log** | `findings.json` — untracked, records what was tried, scores, observations | `results.tsv` — untracked, records commit, val_metric, status |

Lock the evaluation first. Everything else is fair game.

---

## Core Principles (Apply Always)

| Principle | Rule |
|---|---|
| **Single metric** | Pick one metric before starting. Don't switch mid-experiment. Don't add a second metric to "explain" a bad result — fix the metric, then restart. |
| **One change at a time** | One prompt clause, one schema field, one model parameter, one retrieval tweak. Never rewrite the prompt AND change the model AND adjust temperature simultaneously. |
| **Keep/discard discipline** | If metric improves → commit and advance. If equal or worse → `git reset` to previous. No exceptions. |
| **Simplicity criterion** | Equal metric with less code is a win. Complexity requires a meaningful gain to justify it. |
| **Fixed budget** | Every experiment runs for the same time or on the same test set. Never compare runs with different budgets. |
| **Autonomous loop** | Once the loop starts, do NOT pause to ask the human if you should continue. The human may be asleep. Run until manually stopped, period. |

---

## The Experiment Loop (Universal)

```
SETUP:
  1. Agree on a run tag. Create branch: git checkout -b autoresearch/<tag>
  2. Read all in-scope files — understand the baseline before changing anything
  3. Verify data, dependencies, and test inputs exist
  4. Run baseline as-is. Record in findings log. This is your reference point.

LOOP FOREVER:
  1. Check git state (current branch/commit)
  2. Make ONE change to the modifiable file(s)
  3. git commit
  4. Run the evaluation → capture metric
  5. Log result (commit/id, metric score, status, description of change)
  6. If metric improved → keep commit, advance branch
  7. If equal or worse → git reset --hard <previous commit>, log as "discard"
  8. Repeat

CRASH / TIMEOUT:
  - Fix obvious bugs (typos, schema mismatches). Don't retry the same broken idea twice.
  - If a run exceeds 2× expected budget, kill it, log as crash, revert, move on.
  - Out of ideas? Re-read locked files for new angles. Try combining near-misses. Never stop the loop.
```

---

## Mode A: LLM Application Work

Use this mode for any feature that calls an LLM — API routes, agents, evaluation pipelines, prompt chains.

### What to modify vs. lock

**Modifiable (change one at a time):**
- System prompt text
- User prompt template
- Context injected into the prompt (examples, constraints, background)
- Response schema / output format
- Model parameters: `temperature`, `max_tokens`, `top_p`
- Retrieval strategy (what documents are fetched and how they're ranked)

**Locked (never change mid-experiment):**
- The evaluation function and how the metric is computed
- The test inputs (same set every run)
- The response parser (how structured output is extracted)
- The metric definition

### The findings log

Every LLM feature should maintain a `findings.json` alongside the code. Not committed — it's a working log.

```json
[
  {
    "timestamp": "2026-03-21T10:00:00Z",
    "change": "baseline",
    "metric": 6.5,
    "status": "keep",
    "observations": "Model misses era transitions, repeats recommendations from prior runs"
  },
  {
    "timestamp": "2026-03-21T10:30:00Z",
    "change": "added explicit instruction to reference slot keys in jarring transitions",
    "metric": 7.8,
    "status": "keep",
    "observations": "Much more specific output, correctly flags era4→era5 gap"
  },
  {
    "timestamp": "2026-03-21T11:00:00Z",
    "change": "increased max_tokens to 4096",
    "metric": 7.6,
    "status": "discard",
    "observations": "More verbose but same quality — complexity not justified"
  }
]
```

### History injection pattern

For features that run repeatedly (daily analysis, iterative review, ongoing evaluation), inject prior results into the prompt. The LLM sees its own past scores and recommendations, tracks whether they were acted on, and avoids repeating stale advice.

```js
function buildPriorRunsContext(history) {
  if (history.length === 0) return '';
  const recent = history.slice(-5).reverse(); // last 5, most recent first
  const lines = ['PRIOR RUNS (most recent first — track progress, avoid repeating stale advice):'];
  for (const [i, run] of recent.entries()) {
    lines.push(`\nRun ${history.length - i} — score=${run.metric} | ${run.change}`);
    if (run.recommendations) lines.push(`  Recommendations: ${run.recommendations.join(' | ')}`);
  }
  lines.push('\nNote whether prior recommendations were acted on. Flag unresolved ones. Skip resolved ones.');
  return lines.join('\n');
}

const prompt = `${buildPriorRunsContext(history)}\n\nYour task here...`;
```

**Use history injection when:** the call runs repeatedly and you want the LLM to track its own progress over time.
**Skip it when:** one-shot call, context is very constrained, or each call is fully independent.

**Important:** this is human-in-the-loop mode. The LLM provides better feedback each run; the *human* acts on the recommendations. The next call then sees whether they did. This is not a fully automated keep/discard loop — that requires an automated evaluation harness.

### Context accumulation principle

As your findings accumulate, feed them back into the prompt:

| What you found | Where it goes |
|---|---|
| LLM consistently gets X wrong | Add as an explicit constraint in the system prompt |
| Certain output format works best | Harden it in the response schema |
| A particular example produces great results | Add as a few-shot example in context |
| An edge case the LLM misses | Add to the locked test set (it's now part of evaluation) |

This is the application equivalent of "advancing the branch" — each kept change makes the baseline stronger.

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

---

## Results Logging

### Training experiments — `results.tsv` (tab-separated, NOT CSV)

```
commit	val_metric	memory_gb	status	description
a1b2c3d	0.9979	44.0	keep	baseline
b2c3d4e	0.9932	44.2	keep	increase matrix LR to 0.05
c3d4e5f	1.0050	44.0	discard	switch to GeLU activation
d4e5f6g	0.0000	0.0	crash	double model width (OOM)
```

### LLM application — `findings.json`

```json
[{"timestamp": "...", "change": "...", "metric": 7.8, "status": "keep", "observations": "..."}]
```

**Both files: never commit. Leave untracked. They are your audit log.**

---

## Common Pitfalls

### Universal
- **Metric drift**: added a second metric mid-experiment to "explain" a bad score → stop, fix the metric, restart from baseline
- **Two changes at once**: can't know which change caused the improvement → always isolate

### Application-level
- **Prompt regression**: a change that improves one test case breaks another → always run the full test set, never a single example
- **Metric gaming**: LLM produces high scores that don't reflect real quality → the metric is broken; fix it before continuing

### Training
- **Loss explosion**: loss > 100 or NaN → log as crash, revert, try 2–5× lower LR
- **OOM on baseline**: reduce `DEVICE_BATCH_SIZE` before attempting any architecture changes — establish baseline first
- **GC stalls**: forgetting to disable Python GC causes latency spikes that corrupt time-budget comparisons

---

## Applying to a New Project

1. **Identify the modifiable thing** — prompt file, config, training script
2. **Identify the locked thing** — evaluation harness, test set, metric definition
3. **Define the budget** — time budget (training) or fixed test set (application)
4. **Define the single metric** — one number, lower or higher is better, never changes mid-run
5. **Initialize the findings log** — `findings.json` or `results.tsv`, untracked
6. **Run baseline first** — never skip this
7. **Start the loop** — keep/discard, one change at a time, never stop to ask
