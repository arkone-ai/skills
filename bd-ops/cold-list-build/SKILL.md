---
name: cold-list-build
description: Build a prospect list matching your ICP (Ideal Customer Profile) using web research. Triggers on phrases like "build a prospect list", "cold list", "find leads", "ICP research", "lead generation list", "build target accounts list", "find companies to target".
license: MIT
compatibility: Designed for Claude Code
---

# /cold-list-build

Research and compile a scored prospect list matching your ICP criteria — using web search across multiple angles — and output as CSV + Markdown summary.

## Step 1 — Gather Inputs

Ask the user for the following before proceeding.

**Required (ICP criteria):**
- Industry or vertical (e.g., "B2B SaaS", "e-commerce", "fintech startups")
- Company size range (e.g., "10-200 employees", "Series A to Series C", "$1M-$50M ARR")
- Geography (e.g., "US", "North America", "Europe", "global")

**Optional (ask, don't block on):**
- Keywords or descriptors (e.g., "uses Salesforce", "sells to enterprise", "has a data team")
- Tech stack signals (e.g., "built on AWS", "uses Stripe", "Shopify sellers")
- Number of companies to find (default: 25, max: 100)
- Domains to exclude (competitors, existing customers)
- Output format preference (CSV / Markdown table / both) — default: both
- LinkedIn Sales Navigator saved search names to reference (user can mention these)

## Step 2 — Research Companies

Use WebSearch to find companies matching the ICP criteria. Run searches from multiple angles to maximize coverage and avoid overlap:

**Angle 1 — Direct company search:**
`"{industry}" companies "{location}" "{size signal}"` (e.g., "B2B SaaS companies US 50-200 employees")

**Angle 2 — Platform/marketplace signals:**
`site:linkedin.com "{industry}" "{role}" companies` (e.g., search LinkedIn company pages)
`site:g2.com "{category}" companies` or `site:capterra.com`

**Angle 3 — Growth signals:**
`"{industry}" companies "series A" OR "series B" 2025 2026` (recently funded = actively buying)
`"{industry}" companies hiring "{role}"` (hiring signal = growth)

**Angle 4 — Lists and directories:**
`best "{industry}" companies {year}` (curated lists)
`"{industry}" startup directory` or `"{vertical}" company list`

**Angle 5 — Investor portfolios (if relevant):**
`"{industry}" portfolio site:a16z.com OR site:sequoiacap.com OR site:ycombinator.com`

Run at least 3 different search angles. After each search, extract company names and websites. Continue until you have at least {requested_count} candidates (before deduplication and scoring).

## Step 3 — Gather Company Details

For each candidate company, collect the following (use WebFetch on company website if needed):

| Field | How to find |
|---|---|
| Company name | From search result |
| Website | From search result |
| Industry | From website / search snippet |
| Estimated employee count | LinkedIn snippet, Crunchbase, website "about" page |
| HQ location | Website, LinkedIn |
| Brief description | What they do (1 sentence) from website or search snippet |
| Potential contact | CEO/founder for SMB; VP/Director of relevant dept for mid-market |
| Contact LinkedIn URL | If found in search |
| Confidence level | High = 2+ sources, Medium = 1 source, Low = inferred only |

Use WebFetch on company websites only when search snippets don't provide enough detail. Be efficient — don't fetch every page.

## Step 4 — Deduplicate

Remove duplicates:
- Same domain (e.g., acme.com and www.acme.com → same company)
- Same company name with different capitalizations
- Parent companies and their subsidiaries (keep parent unless ICP targets subsidiaries)

## Step 5 — Score Against ICP

Score each company from 0 to 10 against the user's ICP criteria:

| Criteria | Max points | Scoring rule |
|---|---|---|
| Industry match | 3 | 3 = exact match, 2 = adjacent, 1 = loosely related, 0 = unrelated |
| Company size match | 2 | 2 = within range, 1 = close to range, 0 = outside range |
| Geography match | 2 | 2 = exact match, 1 = adjacent region, 0 = wrong region |
| Keywords/tech match | 2 | 2 = clear signal found, 1 = partial signal, 0 = no signal |
| Growth signal | 1 | 1 = hiring, recently funded, or expansion signal found |

**Only include companies scoring ≥6 in the output.**

If fewer than 10 companies score ≥6: notify the user, show the top scorers anyway, and suggest loosening the ICP criteria.

## Step 6 — Build Output

### CSV file: `./prospect-list-{date}.csv`

Columns:
```
company,website,industry,size,location,description,contact_name,contact_role,contact_linkedin,icp_score,confidence,source_notes
```

One row per company, sorted by icp_score descending.

### Markdown summary: `./prospect-list-{date}.md`

Include:
1. **ICP Summary** — recap the criteria used
2. **Results table** — all companies ≥6 score, formatted as a Markdown table with columns: Company | Website | Industry | Size | Score | Notes
3. **Research notes** — search angles used, total candidates found before filtering, number after scoring filter

## Step 7 — Confirm

Confirm to the user:
- Total companies researched
- Number passing ICP score filter (≥6)
- Search angles used
- Files saved (CSV + Markdown paths)
- Top 3 companies by score with a 1-sentence note on each

## Error Handling

| Error | Action |
|---|---|
| ICP criteria too broad | Ask: "Can you narrow the industry or size range? Very broad criteria may return low-quality leads." |
| Fewer than 10 companies found | Run additional search angles; notify user and show what was found |
| Company website blocked | Use search snippet data only; mark confidence as Medium or Low |
| Size/funding data not available | Leave field blank; score size criteria as 0 if required, 1 if partially inferred |
| User requests >100 companies | Cap at 100; explain: "Research quality drops above 100 — recommend starting with top 25" |
| Excluded domain appears in results | Silently remove from output; note exclusion count in summary |
