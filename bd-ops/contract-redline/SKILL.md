---
name: contract-redline
description: "Analyze a contract clause-by-clause against your standard terms, flag deviations, risk-rate each clause, and suggest counter-language. Use this skill when: 'review this contract', 'contract redline', 'redline this agreement', 'analyze contract terms', 'contract risk analysis'. Also trigger for: 'legal review', 'clause analysis', 'contract comparison', 'MSA review', 'vendor agreement review'."
license: MIT
compatibility: Designed for Claude Code
---

# Contract Redline

Analyze a contract clause-by-clause against your standard terms. Flag deviations, risk-rate each clause, and generate specific counter-language for unfavorable terms.

## When to Use

- Reviewing a vendor or customer contract before signing
- Comparing their paper against your standard terms
- Identifying deal-breakers and negotiation priorities
- Generating ready-to-use counter-language for red flag clauses

## Step 1: Gather Inputs

### Required

| Input | Description |
|---|---|
| Their contract | File path to PDF, DOCX, or TXT |
| Your standard terms | File path OR description of your key positions |

### Optional

| Input | Default |
|---|---|
| Risk tolerance | `moderate` (options: conservative / moderate / aggressive) |
| Jurisdiction | Not specified |
| Deal size | Not specified — affects risk weighting |
| Industry-specific concerns | None |

If the contract file path is missing, ask the user before proceeding.

## Step 2: Read the Documents

Use the Read tool to parse both documents.

- If their contract is a PDF, use the Read tool directly — it supports PDF parsing.
- If your standard terms are provided as a description rather than a file, use the description as the baseline.
- Extract all clauses and clause headings from their contract. Group by section.
- If a document cannot be parsed, ask the user for a plain-text or DOCX version.

## Step 3: Clause-by-Clause Analysis

For each clause in their contract, compare it against your standard terms and assess:

**Deviation Classification:**

| Label | Meaning |
|---|---|
| Favorable | Better than your standard terms |
| Neutral | Consistent with your standard terms |
| Unfavorable | Worse than your standard terms — needs negotiation |
| Unacceptable | Cannot sign as-is — deal-breaker unless changed |

**Risk Level:**

| Level | Meaning |
|---|---|
| Low | Minor deviation, manageable exposure |
| Medium | Notable risk, recommend addressing |
| High | Significant exposure, must negotiate |
| Critical | Deal-breaker — cannot proceed without change |

**Key clause areas to analyze:**

| Clause Area | What to assess |
|---|---|
| Liability Cap | Is there a cap? Is it reasonable (1× or 12× monthly fees is standard)? Uncapped = critical |
| Indemnification | Mutual or one-sided? Scope — does it cover third-party IP claims? |
| IP Ownership | Who owns work product? Contractor/vendor IP vs. your IP — must retain your pre-existing IP |
| Termination Rights | Termination for convenience (both parties)? Notice period? Cure rights for breach? |
| Payment Terms | Net 30 is standard. Net 60+ = unfavorable. Late fees, payment on acceptance only = risk |
| Warranty | What warranties are disclaimed? Is DISCLAIMER OF WARRANTIES mutual? |
| Confidentiality | Is definition of confidential information reasonable? Duration? Permitted disclosures? |
| Non-Compete / Non-Solicit | Does it restrict your business? Scope, duration, geography — anything broad = flag |
| Dispute Resolution | Arbitration vs. litigation? Which jurisdiction? Class action waiver? |
| Data Protection / GDPR | Who is controller vs. processor? DPA included? Security obligations? Breach notification? |
| Insurance | What coverage is required? Amounts reasonable for deal size? |
| Force Majeure | What triggers it? Does it include pandemics, supply chain? Notice requirements? |

Apply risk tolerance:
- **Conservative**: Flag any non-standard deviation regardless of severity
- **Moderate**: Flag unfavorable and unacceptable clauses
- **Aggressive**: Flag only unacceptable / critical clauses

## Step 4: Generate Counter-Language

For every clause rated **Unfavorable** or **Unacceptable**, draft specific counter-language. Format:

```
**[Clause Name]**
Their language: [summary of their position]
Suggested counter: [ready-to-use alternative text or position]
Rationale: [why this change is needed]
```

Keep counter-language concise and legal-sounding. Do not fabricate legal citations.

## Step 5: Generate Report

Structure the report as follows:

### Executive Summary

Overall risk level (Low / Moderate / High / Critical), total clauses reviewed, counts by deviation type, and a 2-3 sentence summary of the most important issues.

### Clause-by-Clause Comparison Table

| # | Clause | Deviation | Risk | Notes |
|---|---|---|---|---|
| 1 | Liability Cap | Unacceptable | Critical | No cap specified — must add 12× monthly fees cap |

### Critical Issues (Deal-Breakers)

Numbered list of all Critical risk clauses. These must be resolved before signing.

### Negotiation Priorities

Ordered list of issues to raise, by impact:
1. Critical / Unacceptable items first
2. High risk / Unfavorable items second
3. Medium risk items as stretch goals

### Suggested Counter-Language

Full counter-language for each flagged clause (from Step 4).

## Step 6: Save Output

Save the complete report to:

```
./contract-redline-{YYYY-MM-DD}.md
```

## Step 7: Output Summary

```
Contract Redline Complete
─────────────────────────
Document:       {filename}
Clauses:        {total} reviewed
Favorable:      {count}
Neutral:        {count}
Unfavorable:    {count}
Unacceptable:   {count}
Overall Risk:   {Low / Moderate / High / Critical}
Critical Issues: {count}
Saved to:       ./contract-redline-{date}.md
```

## Error Handling

| Error | Action |
|---|---|
| Contract file not found | Ask user to verify path |
| Unsupported file format | Inform user — accept PDF, DOCX, TXT, MD |
| Document cannot be parsed | Ask for plain text or DOCX version |
| No standard terms provided | Ask user to describe their key positions before proceeding |
| Document too large | Process by section, note any sections skipped |
| File write fails | Display report in conversation so user can copy it |

## Disclaimer

> This analysis is for informational purposes only and does not constitute legal advice. Consult with a qualified attorney before signing any contract.
