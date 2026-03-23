---
name: rfp-analyze
description: "Analyze an RFP document and produce a compliance matrix, go/no-go recommendation, and response plan. Use this skill when: 'analyze this RFP', 'RFP response', 'RFP review', 'should we respond to this RFP', 'RFP compliance matrix'. Also trigger for: 'request for proposal', 'RFP evaluation', 'bid analysis', 'tender analysis', 'proposal response plan'."
license: MIT
compatibility: Designed for Claude Code
---

# Skill: rfp-analyze

Analyze a Request for Proposal (RFP) document and produce a compliance matrix, go/no-go scorecard with recommendation, red flag assessment, and a section-by-section response plan.

## When to Use

- Evaluate whether to respond to an RFP (go/no-go decision)
- Build a compliance matrix against RFP requirements
- Create a structured response plan for an RFP
- Identify red flags or risky terms in an RFP

---

## Step 1: Gather Inputs

### Required

| Input | Description |
|---|---|
| **RFP document** | File path to the RFP (PDF, DOCX, or text file) |

### Optional

| Input | Default if omitted |
|---|---|
| **Capabilities list** | Mark compliance matrix as "To Be Determined" |
| **Past RFP responses** | File paths to previous responses for reference |
| **Team capacity / resource constraints** | Omit owner assignments in response plan |
| **Strategic priorities** | Use neutral weighting in go/no-go scorecard |

If the RFP document path is missing, ask the user. Never proceed without a document to analyze.

---

## Step 2: Read and Extract

Parse the RFP document thoroughly. Extract the following into a structured summary:

| Field | What to extract |
|---|---|
| **Issuing organization** | Name, department, primary contact, email, phone |
| **Submission deadline** | Date, time, timezone |
| **Format requirements** | Page limits, required sections, number of copies, electronic vs physical |
| **Project scope** | High-level description of what the issuer wants delivered |
| **Objectives** | Stated goals, success criteria, desired outcomes |
| **Requirements** | Every requirement — categorize each as **Must-Have** or **Nice-to-Have** |
| **Evaluation criteria** | Scoring methodology, weights per category (if stated) |
| **Budget range** | Disclosed budget, funding source, cost ceiling (if any) |
| **Questions period** | Deadline for questions, submission method, Q&A conference dates |
| **Contract terms** | Duration, renewal options, termination clauses, liability provisions |
| **Submission instructions** | Where to submit, naming conventions, required forms |

Present this as a clean **RFP Summary** section at the top of the output document.

If any field is not found in the document, mark it as "Not specified in RFP" rather than guessing.

---

## Step 3: Build Compliance Matrix

Create a table with these columns:

| Req # | Requirement Description | Priority | Can We Meet It | Evidence / Approach | Notes |
|---|---|---|---|---|---|
| 1 | Example requirement text | Must | Yes | Description of how | Any caveats |

### Column definitions

- **Req #** — Sequential number, grouped by RFP section
- **Requirement Description** — Verbatim or closely paraphrased from the RFP
- **Priority** — `Must` (mandatory/shall/required) or `Nice` (desired/preferred/optional)
- **Can We Meet It** — `Yes` / `Partial` / `No` / `TBD`
- **Evidence / Approach** — How the requirement would be met; reference past work if provided
- **Notes** — Risks, dependencies, assumptions, or clarification questions

### Auto-fill logic

- If the user provided a capabilities list, auto-fill the "Can We Meet It" and "Evidence / Approach" columns by matching capabilities to requirements.
- If no capabilities list was provided, set all "Can We Meet It" values to `TBD` and prompt the user: "I've listed all requirements. Please review and fill in your compliance status for each, or provide your capabilities list so I can auto-fill."

### Compliance summary

After the table, provide counts:

```
Compliance Summary: X Yes | Y Partial | Z No | W TBD out of N total requirements
Must-Have compliance: X/N met | Y/N partial | Z/N gaps
```

---

## Step 4: Go/No-Go Scorecard

Score each dimension on a 1-5 scale:

| Dimension | Score (1-5) | Weight | Weighted Score | Rationale |
|---|---|---|---|---|
| **Deal size / revenue potential** | | 20% | | Expected contract value vs effort |
| **Win probability** | | 25% | | Compliance %, relationship, incumbency, past wins |
| **Strategic value** | | 20% | | Brand-name client, new market, referenceable win |
| **Resource cost** | | 15% | | Effort to respond + deliver; opportunity cost |
| **Competition level** | | 10% | | Sole source (5) vs open field with many bidders (1) |
| **Relationship strength** | | 10% | | Existing relationship with issuer (5) vs cold (1) |

### Scoring guidance

- **1** = Very unfavorable / high risk
- **2** = Below average
- **3** = Neutral / average
- **4** = Favorable
- **5** = Very favorable / low risk

### Recommendation thresholds

| Weighted Total | Recommendation |
|---|---|
| 4.0 - 5.0 | **Strong Go** — Pursue aggressively |
| 3.0 - 3.9 | **Lean Go** — Pursue with noted reservations |
| 2.0 - 2.9 | **Lean No-Go** — Decline unless strategic factors override |
| 1.0 - 1.9 | **Strong No-Go** — Do not pursue |

Provide a 2-3 sentence rationale explaining the recommendation. If the user provided strategic priorities, weight those dimensions more heavily and explain the adjustment.

---

## Step 5: Response Outline

Build a section-by-section response plan that maps to the RFP's required structure:

| RFP Section | Key Messages | Evidence to Cite | Strength | Owner |
|---|---|---|---|---|
| Executive Summary | Lead with value prop, mirror issuer's language | Past wins, metrics | Strong | |
| Technical Approach | Detail methodology, tools, innovation | Case studies | | |
| ... | ... | ... | ... | ... |

For each section:
- **Key Messages** — 2-3 bullet points of what to emphasize
- **Evidence to Cite** — Specific past projects, certifications, metrics (from provided references)
- **Strength** — `Strong` / `Moderate` / `Weak` based on compliance matrix
- **Owner** — Assign if team capacity was provided; otherwise leave blank

Flag sections that need subject matter expert (SME) input with a `[NEEDS SME]` tag.

Flag sections where you are weakest with a `[RISK]` tag and suggest mitigation strategies.

---

## Step 6: Red Flags

Scan the RFP for problematic terms and flag each:

| Red Flag | Location | Severity | Detail |
|---|---|---|---|
| Unlimited liability | Section 8.3 | High | No liability cap specified |
| ... | ... | ... | ... |

### What to flag

- **Contract terms**: Unlimited liability, full IP assignment, one-sided termination clauses, non-compete restrictions, most-favored-nation pricing
- **Timeline issues**: Unrealistic delivery dates, compressed response window, no extension provisions
- **Scope concerns**: Vague deliverables, open-ended requirements, scope creep language ("including but not limited to")
- **Financial risks**: Unusual payment terms (net 90+, payment on completion only), no price escalation clause, penalty clauses without caps
- **Process concerns**: Restricted Q&A period, unusual evaluation criteria, incumbent-favoring language

For each red flag, suggest a mitigation: negotiate the term, add an assumption in the response, or factor into go/no-go scoring.

---

## Step 7: Save Output

Save the complete analysis to:

```
./rfp-analysis-{rfp-name-slug}-{YYYY-MM-DD}.md
```

Where `{rfp-name-slug}` is derived from the RFP title or issuing organization (lowercase, hyphens, strip non-alphanumeric characters).

The file should contain all sections: RFP Summary, Compliance Matrix, Go/No-Go Scorecard, Response Outline, and Red Flags.

---

## Step 8: Output Summary

```
RFP Analysis Complete
─────────────────────
RFP:              {rfp_title}
Issuer:           {issuing_organization}
Deadline:         {submission_deadline}
Requirements:     {total_count} ({must_count} must-have, {nice_count} nice-to-have)
Compliance:       {yes_count} met | {partial_count} partial | {no_count} gaps | {tbd_count} TBD
Recommendation:   {Strong Go | Lean Go | Lean No-Go | Strong No-Go} (score: {weighted_total}/5.0)
Red flags:        {red_flag_count} identified
Saved to:         ./rfp-analysis-{slug}-{date}.md
```

---

## Error Handling

| Error | Action |
|---|---|
| RFP file path missing | Ask user — never proceed without a document |
| RFP file not found | Check path, suggest corrections, ask user to verify |
| Unsupported file format | Inform user; accept PDF, DOCX, TXT, MD, HTML |
| PDF cannot be parsed | Ask user to provide a text or DOCX version |
| RFP is too short or unclear | Warn user that extraction may be incomplete; proceed with best effort |
| No requirements found | Flag to user; ask if requirements are in a separate attachment |
| Capabilities list not provided | Set compliance to TBD; prompt user to fill in |
| Write permission denied | Try `~/Desktop/` as fallback, inform user |
| Special chars in RFP name | Slugify for filename (lowercase, hyphens, strip non-alnum) |
