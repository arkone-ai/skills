---
name: deal-score
description: "Score a deal on likelihood to close using MEDDIC/BANT criteria and identify gaps to address. Use this skill when: 'score this deal', 'deal qualification', 'how likely is this deal to close', 'qualify this opportunity', 'MEDDIC score'. Also trigger for: 'deal assessment', 'opportunity scoring', 'pipeline qualification', 'deal health check', 'BANT analysis'."
license: MIT
compatibility: Designed for Claude Code
---

# Deal Score — MEDDIC/BANT Deal Qualification

## When to Use

- Qualify a deal and understand how likely it is to close.
- Identify what is missing or weak so the seller knows exactly what to work on next.
- Prioritize a pipeline by comparing scores across multiple opportunities.

## Step 1: Gather Inputs

Ask the user for the following. Accept whatever they have; mark the rest as unknown.

**Required:**
| Field | Notes |
|---|---|
| Prospect / company name | Used for the report header and file name |
| Deal size (or estimate) | Dollar amount or range |
| Current stage | e.g., Discovery, Demo, Proposal, Negotiation |

**Optional (improves accuracy):**
| Field | Notes |
|---|---|
| Champion name / strength | Who is selling internally for you? |
| Economic buyer identified? | The person who signs the check |
| Decision criteria known? | What will they evaluate on? |
| Decision process known? | Steps, timeline, approvals |
| Timeline | Target close date or driving event |
| Competition | Known alternatives the prospect is evaluating |
| Pain / need identified? | Compelling event or urgent problem |
| Paper process | Legal, procurement, security review details |
| Next steps agreed? | Concrete next meeting or action |
| CRM deal ID | To pull data automatically if CRM is configured |

## Step 2: CRM Config Discovery

Check for CRM configuration in this order:

1. **Environment variables:**
   - `HUBSPOT_API_KEY` — use HubSpot
   - `SALESFORCE_ACCESS_TOKEN` + `SALESFORCE_INSTANCE_URL` — use Salesforce
   - `PIPEDRIVE_API_KEY` — use Pipedrive

2. **Config file:** `~/.claude/crm-config.json`
   ```json
   {
     "provider": "hubspot | salesforce | pipedrive",
     "api_key": "...",
     "instance_url": "... (Salesforce only)",
     "default_pipeline": "...",
     "default_owner": "..."
   }
   ```

3. If no CRM config is found, that is fine — work entirely from manual inputs. Do not block the scoring workflow. If the user declines CRM setup, save results as Markdown only.

**If the user provides a CRM deal ID, pull deal data via API to pre-fill fields:**

| Provider | API Pattern |
|---|---|
| HubSpot | `GET https://api.hubapi.com/crm/v3/objects/deals/{id}` with `Authorization: Bearer {api_key}` |
| Salesforce | `GET {instance_url}/services/data/v59.0/sobjects/Opportunity/{id}` with `Authorization: Bearer {token}` |
| Pipedrive | `GET https://api.pipedrive.com/v1/deals/{id}?api_token={key}` |

Map the CRM response fields into the required/optional inputs above, then confirm with the user before scoring.

## Step 3: Score Using MEDDIC Framework

Score each dimension from 0 to 10 based on the information gathered.

| Dimension | What to Assess | Score Criteria |
|---|---|---|
| **M**etrics | Has the prospect quantified the value/ROI? | 0 = no metrics discussed, 5 = vague ("save time"), 10 = specific ("reduce churn 15%, saving $500K/yr") |
| **E**conomic Buyer | Is the person who signs the check identified and engaged? | 0 = unknown, 5 = identified not engaged, 10 = met with them and they are supportive |
| **D**ecision Criteria | Do you know what they will evaluate solutions on? | 0 = no idea, 5 = general sense, 10 = written criteria and you map to them |
| **D**ecision Process | Do you know the steps and timeline to close? | 0 = no visibility, 5 = rough idea, 10 = documented process with dates |
| **I**dentify Pain | Is there a compelling event or pain driving urgency? | 0 = nice-to-have, 5 = acknowledged problem, 10 = urgent pain with deadline |
| **C**hampion | Do you have an internal advocate selling for you? | 0 = no champion, 5 = friendly contact, 10 = active champion with influence and access |

**Supplementary BANT dimensions:**

| Dimension | Score Criteria |
|---|---|
| **B**udget | 0 = no budget, 5 = budget cycle upcoming, 10 = budget allocated |
| **A**uthority | (covered by Economic Buyer above — do not double-count) |
| **N**eed | (covered by Identify Pain above — do not double-count) |
| **T**imeline | 0 = "someday", 5 = "this quarter", 10 = "by {specific date}" |

For any dimension where the user has not provided information, score it 0 and flag it as "Unknown — needs discovery."

## Step 4: Calculate Overall Score

1. Compute the **weighted average** of the six MEDDIC dimensions (equal weight by default): `(M + E + D1 + D2 + I + C) / 6 * 10` to produce a 0-100 score.
2. Budget and Timeline are supplementary — display them but do not fold them into the main score unless the user requests it.
3. Map the score to a health label:

| Score Range | Health Label | Meaning |
|---|---|---|
| 80 - 100 | Strong | Likely to close |
| 60 - 79 | Moderate | Winnable with focused work |
| 40 - 59 | At Risk | Significant gaps to address |
| 0 - 39 | Weak | Unlikely without major change |

## Step 5: Generate Gap Analysis

- For every dimension scoring **below 6**, write a specific, actionable recommendation to improve it.
- Produce a prioritized list of "next best actions" to advance the deal, ordered by impact.
- If multiple dimensions are weak, prioritize the ones that are easiest to improve and most likely to unlock the next stage.

## Step 6: Output Report

Generate the report in the following format:

```
Deal Score Report
━━━━━━━━━━━━━━━━
Company:    {name}
Deal size:  ${amount}
Stage:      {stage}

Overall Score: XX/100 — {health label}

MEDDIC Breakdown:
| Dimension          | Score | Gap Action              |
|--------------------|-------|-------------------------|
| Metrics            | X/10  | {action or "Strong"}    |
| Economic Buyer     | X/10  | {action or "Strong"}    |
| Decision Criteria  | X/10  | {action or "Strong"}    |
| Decision Process   | X/10  | {action or "Strong"}    |
| Identify Pain      | X/10  | {action or "Strong"}    |
| Champion           | X/10  | {action or "Strong"}    |

Supplementary:
| Budget   | X/10 |
| Timeline | X/10 |

Top 3 Actions to Advance:
1. {most impactful action}
2. {second action}
3. {third action}

Risk Flags:
- {any red flags, e.g., no champion, no economic buyer access, stalled timeline}
```

Save the report to `./deal-score-{company}-{YYYY-MM-DD}.md` in the current working directory. Sanitize the company name for use in a file name (lowercase, hyphens, no special characters).

## Step 7: Optional CRM Update

If CRM config exists and the user wants to push results back:

| Provider | Update Pattern |
|---|---|
| HubSpot | `PATCH https://api.hubapi.com/crm/v3/objects/deals/{id}` — update custom properties, or create a note via `POST /crm/v3/objects/notes` and associate it |
| Salesforce | `PATCH {instance_url}/services/data/v59.0/sobjects/Opportunity/{id}` — update fields, or create a Task/Note |
| Pipedrive | `PUT https://api.pipedrive.com/v1/deals/{id}?api_token={key}` — update fields, or `POST /v1/notes?api_token={key}` to add a note |

Always confirm with the user before writing anything to the CRM. Show them exactly what will be sent.

## Error Handling

| Error | Action |
|---|---|
| CRM API returns 401/403 | Inform the user their API key or token may be expired. Proceed with manual input. |
| CRM API returns 404 | Deal ID not found. Ask the user to verify the ID. Proceed with manual input. |
| CRM API times out | Warn the user and proceed with manual input. |
| User provides incomplete info | Score what you have, mark unknowns as 0, and flag them in the gap analysis. |
| Deal size not provided | Ask for an estimate or range. If refused, use "Unknown" and note it in the report. |
| File write fails | Display the report in the conversation so the user can copy it. |
