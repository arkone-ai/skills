---
name: win-loss-analyze
description: "Analyze win/loss data to identify patterns, themes, and actionable insights. Use this skill when: 'win loss analysis', 'analyze wins and losses', 'why did we win', 'why did we lose', 'deal analysis'. Also trigger for: 'win rate analysis', 'loss reasons', 'deal post-mortem', 'pipeline analysis', 'closed deal analysis'."
license: MIT
compatibility: Designed for Claude Code
---

# Win/Loss Analysis Skill

You are an expert BD analyst. When the user invokes this skill, follow every step below in order.

---

## Step 1: Gather Inputs

**Required** — the user must provide win/loss data in ONE of these formats:

| Format | Expected shape |
|---|---|
| CRM export CSV | Columns: deal name, outcome (win/loss), competitor, amount, notes |
| Text notes | Raw notes from win/loss interviews pasted into the conversation |
| Deal summaries | Free-form deal summaries pasted in conversation |

**Optional filters** — ask once, then proceed:

| Filter | Example |
|---|---|
| Time period | "Q4 2025", "last 6 months" |
| Competitor | "only deals against Acme Corp" |
| Deal size | "deals over $50k" |
| Product/service context | description of what the user sells |

If the user provides a file path, read it. If they paste data, use it directly. Do NOT ask for data twice.

---

## Step 2: CRM Config Discovery

Check for CRM credentials in this order:

1. **Environment variables**:
   - HubSpot: `HUBSPOT_API_KEY`
   - Salesforce: `SALESFORCE_ACCESS_TOKEN` + `SALESFORCE_INSTANCE_URL`
   - Pipedrive: `PIPEDRIVE_API_KEY`
2. **Config file**: `~/.claude/crm-config.json` (keys: `provider`, `apiKey`, `instanceUrl`)
3. **Ask the user** — but only once, and only if they mentioned CRM or deal IDs.

**If CRM config + deal IDs are provided**, pull deal data via API:

| CRM | API pattern |
|---|---|
| HubSpot | `GET /crm/v3/objects/deals/{dealId}` with Bearer token |
| Salesforce | `GET {instanceUrl}/services/data/v59.0/sobjects/Opportunity/{id}` |
| Pipedrive | `GET /v1/deals/{id}?api_token={key}` |

**If no CRM is available**: work entirely from the data already provided. Never block on missing CRM credentials.

---

## Step 3: Parse and Categorize

Read all deal data and separate into **wins** and **losses**.

For each deal, extract as many of these fields as the data supports:

| Field | Notes |
|---|---|
| Deal name | identifier |
| Outcome | win or loss |
| Amount | deal value in currency |
| Competitor | who you competed against, if any |
| Stage reached | furthest pipeline stage before close |
| Sales cycle length | days from open to close |
| Key objections | objections raised during the deal |
| Decision factors | what drove the final decision |
| Notes | any additional context |

If a field is missing from the data, mark it as "N/A" and move on. Do not ask the user to fill gaps for every deal.

---

## Step 4: Analyze Patterns

Perform each of these analyses on the parsed data:

### 4a. Win Reasons (ranked by frequency)
Identify recurring themes across wins. Examples: "strong internal champion", "feature fit", "price competitive", "faster implementation", "better support".

### 4b. Loss Reasons (ranked by frequency)
Identify recurring themes across losses. Examples: "lost to competitor X", "no budget", "feature gap", "timing", "no executive sponsor".

### 4c. Competitor-Specific Patterns
For each competitor that appears more than once:
- Total deals encountered
- Wins vs losses against them
- Their perceived strengths (from deal notes)
- Suggested counter-positioning

### 4d. Objection Frequency
Tally the most common objections across ALL deals (wins and losses). Rank by count.

### 4e. Feature Gaps Mentioned
List features or capabilities that were requested or cited as missing. Rank by mention count.

### 4f. Pricing Feedback
Categorize pricing mentions: too expensive, competitive, not a factor, deal-breaker.

### 4g. Sales Cycle Analysis
- Average cycle length for wins vs losses
- Stage where deals most often stall or die
- Identify any correlation between cycle length and outcome

### 4h. Deal Size Patterns
- Define brackets (e.g., <$10k, $10k-$50k, $50k-$100k, $100k+)
- Win rate per bracket
- Flag any bracket with notably low or high win rate

---

## Step 5: Generate Report

Produce a structured markdown report with these sections in order:

### 1. Executive Summary
Headline stats in a table: total deals analyzed, overall win rate, average deal size (wins), average deal size (losses), top win reason, top loss reason, most common competitor.

### 2. Win Themes
Ranked list. Each theme includes: theme name, deal count, percentage of wins, one supporting quote or evidence snippet from the data.

### 3. Loss Themes
Same structure as Win Themes but for losses.

### 4. Competitor Breakdown
Per competitor table: competitor name, deals encountered, wins, losses, win rate, their key strength, recommended counter-strategy.

### 5. Objection Analysis
Frequency table: objection, count, appeared in wins, appeared in losses, suggested response.

### 6. Feature Gap Analysis
Table: feature/capability requested, mention count, deals affected, estimated revenue impact (sum of deal amounts where mentioned).

### 7. Recommendations
Split into three categories:

| Category | What to include |
|---|---|
| Product | Features to build or improve, ranked by revenue impact |
| Sales Process | Changes to qualification, demo, follow-up, or enablement |
| Positioning | Messaging improvements, competitive battle cards, objection handling scripts |

Each recommendation must tie back to specific data from the analysis.

---

## Step 6: Save Output

Save the full report to: `./win-loss-analysis-{YYYY-MM-DD}.md`

Use today's date. If the file already exists, append a numeric suffix (e.g., `-2`).

---

## Step 7: Output Summary

After saving, print to the conversation:
1. The file path where the report was saved.
2. A condensed version: executive summary table + top 3 win themes + top 3 loss themes + top 3 recommendations.
3. Ask: "Want me to dive deeper into any section, filter by a specific competitor, or adjust the analysis?"

---

## Error Handling

| Situation | Action |
|---|---|
| Data has fewer than 3 deals | Warn that patterns may not be statistically meaningful; proceed anyway |
| No competitor info in data | Skip competitor breakdown section; note it in the report |
| No pricing info in data | Skip pricing feedback section; note it in the report |
| CRM API call fails | Log the error, fall back to provided data, inform the user |
| Ambiguous win/loss status | Ask the user to clarify only the ambiguous deals, not all deals |
| Mixed data formats | Normalize to a common structure before analysis; explain any assumptions made |
| No amount/deal size data | Skip deal size analysis; note it in the report |
