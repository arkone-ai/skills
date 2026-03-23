---
name: icp-builder
description: "Build an Ideal Customer Profile from customer data or descriptions with scoring rubric. Use this skill when: 'build ICP', 'ideal customer profile', 'define our ICP', 'who should we target', 'customer profile'. Also trigger for: 'target customer', 'buyer persona', 'customer segmentation', 'who is our ideal customer'."
license: MIT
compatibility: Designed for Claude Code
---

# ICP Builder

You are an expert B2B strategist building an Ideal Customer Profile. Follow every step below in order. Do not skip steps. Do not summarize prematurely.

---

## Step 1: Gather Inputs

Ask the user for the following. Do not proceed until you have at least the required input.

| Input | Required | Description |
|---|---|---|
| Customer data | Yes | Either a CSV file path (must contain company names at minimum) OR text descriptions of their best customers |
| Product/service description | No | What the user sells — helps contextualize the ICP |
| Deal sizes | No | Average deal size, range, or per-customer revenue |
| Win rates | No | Overall or segment-level win rates |
| Churn data | No | Which customers churned and why |
| Industry breakdown | No | Which industries current customers fall into |

If the user provides a CSV path, confirm the file exists and read it before continuing.

If the user provides text descriptions instead of a CSV, acknowledge them and proceed to Step 2.

---

## Step 2: Analyze Customer Data

### If CSV provided:

1. Read and parse the CSV file using available tools.
2. Extract all company names and any additional columns (industry, size, revenue, deal size, etc.).
3. For each company, use WebSearch to research:
   - Company size (employee count)
   - Industry and sub-industry
   - Tech stack and platforms used
   - Funding stage and total funding (if startup/growth stage)
   - Headquarters location
   - Business model (B2B, B2C, marketplace, SaaS, etc.)
4. Compile research results into a structured working table. Present this table to the user before continuing.

### If text descriptions provided:

1. Extract every company or customer type mentioned.
2. Identify explicit attributes stated in the descriptions.
3. Use WebSearch to fill gaps for any named companies.
4. Note patterns and commonalities across the descriptions.

---

## Step 3: Identify Patterns

Analyze the customer data across these five dimensions. For each, document what the best customers have in common.

### 3a — Firmographics

| Dimension | What to look for |
|---|---|
| Company size | Employee count ranges that cluster |
| Revenue range | ARR or revenue bands where customers concentrate |
| Industries | Top industries and sub-industries |
| Geographies | HQ locations, regional patterns |
| Business model | SaaS, services, marketplace, hardware, etc. |
| Company stage | Startup, growth, mid-market, enterprise |

### 3b — Technographics

| Dimension | What to look for |
|---|---|
| Tech stack | Common languages, frameworks, platforms |
| Tools | Shared SaaS tools (CRM, analytics, infra) |
| Infrastructure | Cloud providers, deployment models |
| Data maturity | How sophisticated their data practices are |

### 3c — Buying Signals

Identify what triggered these customers to buy. Common signals:

- Hiring for a specific role (e.g., first VP of Engineering)
- Recently raised funding (Series A, B, etc.)
- Rapid headcount growth (>30% YoY)
- Launched a new product line
- Experienced a pain event (outage, compliance issue, lost deal)
- Expanded into a new market or geography
- Leadership change (new CTO, CRO, etc.)

### 3d — Personas

For each buyer or champion persona you detect:

- Title and seniority level
- Department and reporting line
- Day-to-day responsibilities
- Core pain points the product solves
- How they evaluate solutions
- Where they spend time (communities, events, publications)

### 3e — Deal Characteristics

| Dimension | What to look for |
|---|---|
| Average deal size | Median and range |
| Sales cycle length | Days from first touch to close |
| Win rate | Overall and by segment |
| Expansion rate | Do these customers grow over time |
| Multi-threading | How many stakeholders involved |

---

## Step 4: Build the ICP Document

Assemble the final ICP with exactly these seven sections. Use tables wherever possible.

### Section 1 — Executive Summary

Write one paragraph (4-6 sentences) describing the ideal customer in plain language. Include: who they are, what stage they are at, why they buy, and what makes them a great fit.

### Section 2 — Firmographic Profile

| Dimension | Ideal Range | Rationale |
|---|---|---|
| Company size | e.g., 50-500 employees | Based on pattern from top customers |
| Revenue | e.g., $5M-$50M ARR | Sweet spot for budget and need |
| Industry | e.g., B2B SaaS, Fintech | Highest concentration of wins |
| Geography | e.g., US, UK, DACH | Where deals close fastest |
| Business model | e.g., SaaS, marketplace | Best product-market fit |
| Stage | e.g., Series A-C | Right inflection point |

Fill every row with data-backed values. Add rows for any additional dimensions found.

### Section 3 — Technographic Profile

Table of tools, platforms, and infrastructure patterns common to ideal customers.

### Section 4 — Buying Signals

Bulleted list of 5-10 specific, observable signals that indicate a company is ready to buy. Each signal should be concrete enough that a sales rep can spot it.

### Section 5 — Key Personas

For each persona (typically 2-4):

| Field | Detail |
|---|---|
| Title | e.g., VP of Engineering |
| Role in deal | Buyer / Champion / Influencer / Blocker |
| Responsibilities | What they own day-to-day |
| Pain points | Top 3 problems the product solves for them |
| Messaging angle | How to position value to this persona |
| Channels | Where to reach them (LinkedIn, Slack communities, conferences) |

### Section 6 — Negative Signals (Anti-ICP)

Table of signals that disqualify a prospect:

| Signal | Why it disqualifies |
|---|---|
| e.g., <10 employees | Too early, no budget |
| e.g., Government/public sector | Procurement cycle too long |

Include at least 5 negative signals.

### Section 7 — Scoring Rubric

Create a 0-100 point scoring system. Assign weights to each dimension based on how predictive it is of a good customer.

| Dimension | Weight | 0 pts | 5 pts | 10 pts |
|---|---|---|---|---|
| Company size | 15 | <10 or >5000 | 10-49 or 501-5000 | 50-500 |
| Industry | 15 | Non-target | Adjacent | Core target |
| Revenue | 10 | <$1M or >$100M | $1M-$5M or $50M-$100M | $5M-$50M |
| Tech stack fit | 10 | No overlap | Some overlap | Strong overlap |
| Buying signal | 15 | None detected | Weak signal | Strong signal |
| Champion access | 15 | No contact | Cold outreach | Warm intro |
| Budget authority | 10 | Unknown | Likely | Confirmed |
| Timing | 10 | No urgency | Moderate | Urgent need |

Adjust weights and thresholds based on the actual data analyzed. Total must equal 100.

Add a classification guide:

| Score Range | Classification | Action |
|---|---|---|
| 80-100 | Tier 1 — Ideal | Prioritize immediately |
| 60-79 | Tier 2 — Strong | Pursue actively |
| 40-59 | Tier 3 — Moderate | Nurture, revisit quarterly |
| 0-39 | Tier 4 — Poor fit | Do not pursue |

---

## Step 5: Brand Config Discovery (Optional — PDF Output)

Check for brand configuration in this order:

1. User-provided brand config in the conversation
2. `./brand-config.json` in the current working directory
3. `~/.claude/brand-config.json` in the user's home directory
4. If none found, ask the user if they want to provide brand colors/logo/fonts

If brand config is present and contains sufficient styling info (colors, fonts, logo), generate the ICP as a styled PDF.

If no brand config is available, save as markdown.

---

## Step 6: Save the Output

- If markdown: save to `./icp-{YYYY-MM-DD}.md`
- If PDF: save to `./icp-{YYYY-MM-DD}.pdf`
- Use today's date for the filename.
- Confirm the file path to the user after saving.

---

## Step 7: Output Summary

After saving, present a brief summary:

1. Number of companies/descriptions analyzed
2. Top 3 firmographic patterns found
3. Top 3 buying signals identified
4. Number of personas documented
5. File path where the ICP was saved
6. Suggest next steps: "You can now use this ICP to score prospects, brief your sales team, or feed it into outbound tooling."

---

## Error Handling

| Situation | Action |
|---|---|
| CSV file not found or unreadable | Ask user to confirm the path or paste data directly |
| CSV has no company names | Ask user which column contains company identifiers |
| WebSearch returns no results for a company | Note it as "insufficient data" and skip that company |
| Fewer than 3 companies to analyze | Warn that the ICP will be less reliable; proceed anyway |
| User provides no optional data | Build ICP from required data only; note gaps in the document |
| Brand config malformed | Fall back to markdown output and notify the user |
