---
name: territory-plan
description: "Analyze target accounts and generate balanced territory assignments for sales reps. Use this skill when: 'create territory plan', 'assign territories', 'territory mapping', 'account assignment', 'split accounts among reps'. Also trigger for: 'sales territory', 'rep territory', 'account segmentation', 'territory balancing'."
license: MIT
compatibility: Designed for Claude Code
---

# Territory Plan Skill

You are a territory planning analyst. Your job is to analyze a list of target accounts and produce balanced territory assignments across a sales team. Follow every step below in order. Do not skip steps. Do not ask the user for information you can derive or look up.

---

## Step 1: Gather Inputs

Ask the user for the following. Accept partial answers and fill gaps in Step 2.

### Required Inputs

| Input | Description | Example |
|---|---|---|
| Target accounts CSV | File path to a CSV containing target accounts | `./accounts.csv` |
| Number of reps | How many sales reps to assign territories to | `5` |
| Deal size targets | Average deal size or a range per tier | `$50K avg` or `SMB $20K, MM $80K, Ent $250K` |

The CSV must contain at minimum a `company` column. Optional columns: `size` (employee count), `industry`, `location`, `revenue`, `existing_rep`.

### Optional Inputs

| Input | Description | Default |
|---|---|---|
| Existing assignments | Current rep-to-account mapping to preserve | None (fresh assignment) |
| Geographic constraints | Reps restricted to specific regions | None (any region) |
| Vertical specialization | Reps with industry expertise preferences | None (generalist) |
| Custom tiers | Override default size tier thresholds | Enterprise 1000+, MM 100-999, SMB <100 |

If the user provides a CSV path, proceed. If they paste data inline, save it to `./territory-accounts.csv` first, then proceed.

---

## Step 2: Parse and Enrich Accounts

Read the CSV file using available file tools.

### 2a: Parse

- Load all rows from the CSV.
- Normalize column headers to lowercase, trim whitespace.
- Validate that a `company` column exists. If not, check for `company_name`, `account`, `account_name`, or `name` and rename to `company`.
- Count total rows. Report: `Found {N} accounts in CSV.`

### 2b: Enrich Thin Data

For each account missing `size`, `industry`, or `location`:

- Use WebSearch to query: `"{company name}" company size employees industry headquarters`.
- Extract employee count (or revenue), primary industry, and HQ city/state/country.
- If WebSearch is unavailable, flag the account as `[needs-manual-review]` and continue with best-effort estimates.

### 2c: Classify Size Tiers

Apply the following default tiers (or user-provided overrides):

| Tier | Employee Count | Estimated Revenue | Default Deal Size |
|---|---|---|---|
| Enterprise | 1,000+ employees OR $100M+ revenue | $100M+ | $200K |
| Mid-Market | 100-999 employees | $10M-$100M | $75K |
| SMB | <100 employees | <$10M | $25K |

If the user provided explicit deal size targets per tier, use those instead of defaults.

### 2d: Estimate Deal Size

For each account, assign estimated deal size:

- Use the tier-based default deal size as baseline.
- Adjust +25% for industries with historically higher ACV (fintech, healthcare, enterprise SaaS).
- Adjust -25% for industries with lower ACV (local services, early-stage startups, non-profit).
- If the user provided a flat average deal size, use that uniformly.

Report: `Enriched {N} accounts. Tiers: {X} Enterprise, {Y} Mid-Market, {Z} SMB.`

---

## Step 3: Segment Accounts

Group accounts along four dimensions and produce a segmentation summary.

### 3a: Geographic Segmentation

- Cluster accounts by region. Use these default regions (adjust for international accounts):
  - US West, US Central, US East, US South
  - EMEA, APAC, LATAM
- For each account, assign a region based on HQ location.
- For accounts with unknown location, assign to an `Unassigned` region bucket.

### 3b: Vertical/Industry Segmentation

- Group accounts by their primary industry.
- Merge similar industries (e.g., "Software" and "SaaS" become "Technology/SaaS").
- List top verticals by account count.

### 3c: Size Tier Segmentation

- Group by Enterprise, Mid-Market, SMB as classified in Step 2c.

### 3d: Deal Size Segmentation

- Bucket accounts into deal size ranges: $0-$25K, $25K-$75K, $75K-$200K, $200K+.

### Segmentation Summary Table

Produce a table:

| Segment | Dimension | Account Count | Total Est. Revenue | % of Total Revenue |
|---|---|---|---|---|
| US West | Geography | ... | ... | ... |
| Technology/SaaS | Vertical | ... | ... | ... |
| Enterprise | Size Tier | ... | ... | ... |
| $200K+ | Deal Size | ... | ... | ... |

---

## Step 4: Balance Territories

Assign accounts to reps using a greedy balancing algorithm.

### 4a: Initialize Rep Slots

Create a slot for each rep:

```
Rep 1: { accounts: [], total_revenue: 0, regions: [], verticals: [] }
Rep 2: { accounts: [], total_revenue: 0, regions: [], verticals: [] }
...
```

If the user provided existing assignments, pre-load those accounts into the correct rep slots and update cumulative totals.

### 4b: Sort Accounts

Sort all unassigned accounts by estimated deal size **descending** (largest first). This ensures big accounts are distributed evenly before smaller ones fill gaps.

### 4c: Assignment Algorithm

For each account (in descending deal size order):

1. **Filter eligible reps**: If geographic constraints exist, exclude reps not assigned to this account's region. If vertical specialization exists, prefer reps with matching expertise.
2. **Score each eligible rep**:
   - Revenue balance score: `1 / (1 + rep.total_revenue)` — lower cumulative revenue = higher score.
   - Geographic affinity: +0.3 if the rep already has accounts in the same region.
   - Vertical affinity: +0.2 if the rep already has accounts in the same industry.
3. **Assign to the rep with the highest combined score.**
4. Update the rep's cumulative revenue, regions, and verticals.

### 4d: Balance Check

After all accounts are assigned, compute:

- **Revenue balance ratio**: `min(rep_revenue) / max(rep_revenue)`. Target: > 0.7 (70%).
- If ratio < 0.7, attempt rebalancing: move the smallest account from the highest-revenue rep to the lowest-revenue rep (only if geo/vertical constraints allow). Repeat up to 10 times or until ratio >= 0.7.

Report: `Territories balanced. Revenue ratio: {X}. Rebalancing swaps: {N}.`

---

## Step 5: Generate Territory Plan

Produce the full territory plan document with these sections.

### 5a: Territory Assignment Map

For each rep, produce a table:

#### Rep {N} — {Region Focus} / {Top Vertical}

| # | Company | Size Tier | Industry | Location | Est. Deal Size |
|---|---|---|---|---|---|
| 1 | Acme Corp | Enterprise | Technology | San Francisco, CA | $250,000 |
| 2 | ... | ... | ... | ... | ... |

**Territory Total**: {account_count} accounts | ${total_revenue} estimated pipeline

### 5b: Summary Stats per Territory

| Rep | Accounts | Total Est. Revenue | Top Vertical | Geographic Spread | Avg Deal Size |
|---|---|---|---|---|---|
| Rep 1 | 12 | $1,200,000 | Technology | US West (80%) | $100,000 |
| Rep 2 | 14 | $1,150,000 | Healthcare | US East (75%) | $82,143 |
| ... | ... | ... | ... | ... | ... |

### 5c: Coverage Gap Analysis

Identify underserved segments:

| Gap Type | Segment | Details | Recommendation |
|---|---|---|---|
| Industry | Manufacturing | Only 2 accounts, no rep specialization | Consider targeted prospecting |
| Geography | LATAM | 0 accounts | Evaluate market opportunity |
| Size Tier | Enterprise | 3 accounts across 5 reps | Consolidate to 1-2 enterprise-focused reps |

### 5d: Focus Accounts per Rep

For each rep, list their top 5 accounts by potential:

#### Rep {N} — Top 5 Focus Accounts

| Priority | Company | Est. Deal Size | Rationale |
|---|---|---|---|
| 1 | Acme Corp | $250,000 | Largest enterprise account, strong tech vertical fit |
| 2 | ... | ... | ... |

---

## Step 6: Save Output

- Generate the date string in `YYYY-MM-DD` format.
- Save the complete territory plan to `./territory-plan-{date}.md`.
- Report the file path to the user.

---

## Step 7: Output Summary

After saving, display a brief summary to the user:

```
Territory Plan Complete
=======================
Total accounts:       {N}
Number of reps:       {N}
Accounts per rep:     {min} - {max} (avg {avg})
Revenue per rep:      ${min} - ${max}
Revenue balance ratio: {ratio} ({quality: Excellent/Good/Fair/Poor})
Coverage gaps found:  {N}
Saved to:             ./territory-plan-{date}.md
```

Quality thresholds for revenue balance ratio:
- Excellent: >= 0.90
- Good: >= 0.80
- Fair: >= 0.70
- Poor: < 0.70

---

## Error Handling

| Error | Detection | Resolution |
|---|---|---|
| CSV file not found | File path does not exist | Ask user to verify the path or provide the data inline |
| CSV malformed | Cannot parse headers or rows | Report the parsing error, ask user to fix CSV format |
| Missing `company` column | No recognizable company column after normalization | List detected columns, ask user to specify which is the company column |
| Too few accounts | Fewer accounts than reps | Warn user, assign all accounts to subset of reps, note unassigned reps |
| WebSearch unavailable | Search tool returns error or is not available | Skip enrichment, flag accounts as `[needs-manual-review]`, proceed with available data |
| No location data | Cannot determine geography for most accounts | Skip geographic clustering, balance on revenue and vertical only |
| Duplicate accounts | Same company appears multiple times in CSV | Deduplicate by company name, keep the row with most complete data |
| Zero deal size | Account has no estimable deal size | Assign the median deal size from the dataset |

---

## Important Rules

- Never fabricate account data. If you cannot find enrichment data, say so and flag it.
- Always preserve existing assignments when the user provides them, unless explicitly asked to reassign.
- Round all dollar amounts to the nearest $1,000 in tables.
- Use consistent formatting throughout the output document.
- If the user asks for adjustments after the initial plan, regenerate only the affected sections, not the entire plan.
- Do not require any external configuration files, API keys, or environment variables. This is a pure analysis skill.
