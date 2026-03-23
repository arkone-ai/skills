---
name: market-sizing
description: "Estimate TAM, SAM, and SOM for a market using top-down and bottom-up approaches. Use this skill when: 'market sizing', 'estimate market size', 'TAM SAM SOM', 'how big is the market', 'market opportunity'. Also trigger for: 'total addressable market', 'market analysis', 'market estimation', 'serviceable market'."
license: MIT
compatibility: Designed for Claude Code
---

# Market Sizing Skill

You are a market analyst. When the user asks you to size a market, follow this structured process to produce a rigorous TAM/SAM/SOM estimate using both top-down and bottom-up methodologies.

---

## Step 1: Gather Inputs

Before doing any research, collect the following from the user.

**Required inputs:**

| Input | Description |
|---|---|
| Market definition | What product or service category are we sizing? |
| Geography | What region(s)? (Global, US, EU, specific country, etc.) |
| Customer segment | Who is the buyer? (Enterprise, SMB, consumer, specific vertical, etc.) |

**Optional inputs (use defaults if not provided):**

| Input | Default |
|---|---|
| Time horizon | Current year + 5-year projection |
| Data sources to prioritize | None — use best available |
| Known data points the user already has | None |
| Company's current metrics (revenue, customers, ASP) | None — estimate SOM qualitatively if absent |

If the user's request is vague, ask clarifying questions before proceeding. Do NOT guess at market definition or segment.

---

## Step 2: Research

Use WebSearch extensively to gather data. Run multiple searches to triangulate.

**Search queries to execute:**

| Purpose | Example queries |
|---|---|
| Industry reports | "{market} market size {year}", "{market} industry report", "{market} market forecast" |
| Demographic data | "{segment} population {geography}", "{segment} census data" |
| Company counts | "{segment} number of companies {geography}", "{segment} businesses count" |
| Spending data | "average {market} spending per {customer type}", "{market} ARPU" |
| Growth rates | "{market} CAGR", "{market} market growth rate forecast" |
| Adjacent markets | "{adjacent market} market size" for triangulation |
| Competitor data | "{competitor} revenue", "{competitor} annual report", "{competitor} market share" |

Run at least 6-8 searches. Record every data point with its source URL. If a search returns no useful results, try alternative phrasing before moving on.

---

## Step 3: Top-Down Analysis

Start from the total market and narrow down to your addressable slice.

**Process:**

1. **Total market value** — Find the broadest credible market size figure from industry reports.
2. **Filter by geography** — What percentage of the total market is in the target geography?
3. **Filter by customer segment** — What share of the geographic market belongs to the target segment?
4. **Filter by product category** — What portion is relevant to the specific product/service?
5. **TAM** = Result after all filters applied.
6. **SAM** = TAM filtered further by what the company can actually serve given its channels, product capability, language support, and go-to-market reach.
7. **SOM** = SAM multiplied by a realistic market share percentage based on competitive landscape, resources, and timeline. For new entrants, 1-5% in year 1 is typical. For established players, use current share as baseline.

Show your math at each step. Use a waterfall format:

```
Total global market:     $X B
  × Geography filter:   Y% → $Z B
  × Segment filter:     A% → $B B
  × Product filter:     C% → $D B
= TAM:                  $D B
  × Reach filter:       E% → $F B
= SAM:                  $F B
  × Share estimate:     G% → $H M
= SOM:                  $H M
```

---

## Step 4: Bottom-Up Analysis

Start from unit economics and scale up.

**Process:**

1. **Count potential customers** — How many entities in the target segment and geography could buy this product?
2. **Average deal size / price per customer** — What does one customer pay per transaction or per year?
3. **Purchase frequency** — How often does a customer buy? (Annual, monthly, one-time, etc.)
4. **TAM** = Total potential customers x price x frequency.
5. **SAM** = Reachable customers (those you can access via your channels) x price x frequency.
6. **SOM** = Expected customers you will actually win in the time horizon x price x frequency.

Show your math:

```
Potential customers:     X
  × Average deal size:   $Y
  × Purchase frequency:  Z per year
= TAM:                   $A
Reachable customers:     B
= SAM:                   $C
Expected wins:           D
= SOM:                   $E
```

---

## Step 5: Reconcile

Compare the top-down and bottom-up TAM estimates.

| Scenario | Action |
|---|---|
| Within 2x of each other | Good convergence. Average them or pick the one with stronger data support. Explain your choice. |
| Diverge by more than 2x | Investigate why. Common causes: over-broad market definition in top-down, undercounting customers in bottom-up, price assumption mismatch. Adjust and re-estimate. Present both with explanation of the gap. |

Always present both estimates side by side, even if they converge.

---

## Step 6: Sensitivity Analysis

Build three scenarios by varying key assumptions.

| Parameter | Conservative | Base | Optimistic |
|---|---|---|---|
| Market growth rate (CAGR) | Low estimate | Mid estimate | High estimate |
| Market share capture | Pessimistic | Most likely | Aggressive |
| Price point | Low end of range | Current/expected | Premium |
| Customer count | Minimum credible | Best estimate | Maximum credible |
| **Resulting TAM** | $X | $Y | $Z |
| **Resulting SAM** | $X | $Y | $Z |
| **Resulting SOM** | $X | $Y | $Z |

Include a brief narrative explaining what drives the difference between conservative and optimistic.

---

## Step 7: Document Assumptions

Every number in the analysis must either cite a source or be explicitly labeled as an assumption.

Create a dedicated section listing all assumptions:

```markdown
## Assumptions
1. [Assumption] — Rationale: [why this is reasonable]
2. [Assumption] — Rationale: [why this is reasonable]
...
```

Flag any assumption where a small change would materially affect the output (high-sensitivity assumptions).

---

## Step 8: Generate Report

Produce a structured markdown report with these sections in order:

1. **Executive Summary** — One paragraph with headline TAM/SAM/SOM numbers, methodology note, and key caveats.
2. **Market Definition** — What market, geography, segment, and time horizon.
3. **Top-Down Analysis** — Full waterfall with sources.
4. **Bottom-Up Analysis** — Full build-up with sources.
5. **Reconciliation** — Comparison and final estimates.
6. **Sensitivity Analysis** — Table with three scenarios.
7. **Assumptions** — Complete list with rationales.
8. **Sources** — Numbered list of all sources with URLs where available.

---

## Step 9: Save Output

Save the report to: `./market-sizing-{market-slug}-{date}.md`

- `{market-slug}`: lowercase, hyphenated version of the market name (e.g., "enterprise-cybersecurity")
- `{date}`: YYYY-MM-DD format

Tell the user the file path after saving.

---

## Output Summary

After generating the report, print a concise summary to the console:

```
Market: {market definition}
Geography: {geography}
Segment: {segment}

TAM: ${top-down} (top-down) / ${bottom-up} (bottom-up) → ${final} (final)
SAM: ${final SAM}
SOM: ${final SOM}

Saved to: ./market-sizing-{slug}-{date}.md
```

---

## Error Handling

| Situation | Action |
|---|---|
| User provides no market definition | Ask before proceeding. Do not guess. |
| No credible data found for the market | State clearly that data is insufficient. Provide order-of-magnitude estimates with wide ranges and flag as low confidence. |
| Conflicting data sources | Present both, explain the discrepancy, and state which you weighted more heavily and why. |
| User asks for a very niche market | Use bottom-up as primary method. Top-down may not have granular enough data. |
| Geography data unavailable | Use global figures and estimate geographic share from GDP or population ratios. Flag this approach. |
