---
name: partner-scout
description: Research and shortlist potential business partners with fit scoring and outreach suggestions. Triggers on phrases like "find partners", "partner research", "potential partners", "partner scouting", "reseller partners", "integration partners", "co-marketing partners", "find technology partners".
license: MIT
compatibility: Designed for Claude Code
---

# /partner-scout

Research potential partners matching your criteria using web search, score each for partnership fit, and generate a prioritized shortlist with personalized outreach openers for top candidates.

## Step 1 — Gather Inputs

Ask the user for the following before proceeding.

**Required:**
- Partnership type(s): technology integration / reseller / referral / agency / co-marketing / OEM (can be multiple)
- What you're looking for in a partner — describe the ideal partner (e.g., "agencies that serve mid-market B2B SaaS companies", "platforms that integrate with Salesforce", "resellers with enterprise customer bases in DACH")

**Optional (ask, don't block on):**
- Industry or ecosystem (e.g., "Salesforce ecosystem", "Shopify App Store partners", "AWS marketplace sellers")
- Geography focus (e.g., "North America", "Europe", "APAC")
- Company size range for partners (e.g., "50-500 employees", "Series A+")
- Existing partners to exclude (avoid overlap)
- Number of leads to find (default: 20, max: 50)
- Specific technologies or platforms the partner should be on

## Step 2 — Research Partner Candidates

Use WebSearch to find potential partners. Run multiple searches:

**Angle 1 — Marketplace and directory listings:**
- `"{platform}" partner directory` (e.g., "Salesforce AppExchange partners", "HubSpot App Marketplace")
- `"{ecosystem}" certified partners list`
- `"{industry}" technology partners`

**Angle 2 — Conference and community signals:**
- `"{industry}" conference sponsors {year}` (sponsors = active companies in space)
- `"{industry}" association members`

**Angle 3 — Integration and ecosystem pages:**
- Fetch integrations/partners pages from relevant platforms if URLs are known
- `"{product}" integrates with` or `"{product}" ecosystem partners`

**Angle 4 — Direct search:**
- `{partnership_type} companies "{target_industry}" "{geography}"`
- `best {partnership_type} for {product_category}`

For each candidate extracted from search results, note the source (which angle found them).

## Step 3 — Gather Candidate Details

For each partner candidate, collect:

| Field | How to find |
|---|---|
| Company name | From search |
| Website | From search |
| What they do | 1-sentence from website or search snippet |
| Estimated employee count | LinkedIn snippet, website about page, Crunchbase |
| Geography | Website, LinkedIn |
| Partnership type fit | Which partnership type(s) they're suited for |
| Synergy note | Why their customer base or capabilities complement you |
| Warm intro paths | Shared investors, mutual customers, public connections (if findable) |
| Confidence level | High = 2+ sources; Medium = 1 source; Low = inferred |

Use WebFetch on company websites only when needed to resolve ambiguity. Be efficient.

## Step 4 — Score Partnership Fit

Score each candidate from 1 to 5:

| Dimension | Weight | What to assess |
|---|---|---|
| Customer overlap | 35% | Do their customers match your ICP? Would they benefit from your product? |
| Complementary (not competitive) | 25% | Do they fill a gap rather than compete with you? |
| Reach | 20% | How many of the right decision-makers do they have access to? |
| Engagement capacity | 10% | Are they of a size/stage to actively participate in a partner program? |
| Strategic timing | 10% | Are they growing, recently funded, or actively building partnerships? |

Combine into a 1-5 overall fit score:
- 5 = Excellent fit — strong customer overlap, clearly complementary, good reach
- 4 = Good fit — most dimensions positive, one weakness
- 3 = Moderate fit — worth exploring but requires validation
- 1-2 = Weak fit — limited overlap or likely competitive

## Step 5 — Build the Output

### Summary Table (all candidates)

| Company | Website | Partnership Type | Size | Geography | Fit Score | Synergy |
|---|---|---|---|---|---|---|
| [name] | [url] | [type] | [size] | [geo] | [1-5] | [1-sentence] |

Sort by fit score descending.

### Top Partner Profiles (score 4-5 only)

For each top partner, generate a detailed entry:

**[Company Name]** — Fit Score: 5/5
- Website: [url]
- What they do: [description]
- Size: [estimate] | Geography: [geo]
- Partnership type: [type]
- Why they're a fit: [2-3 sentences on synergy, customer overlap, complementarity]
- Warm intro paths: [if found] or "No obvious warm path — cold outreach recommended"
- Confidence: [High/Medium/Low]

### Personalized Outreach Openers (top 5 by score)

For the top 5 candidates, generate a 3-sentence outreach opener:

**Opener for [Company Name]:**
> "[Sentence 1: specific observation about them — something concrete from their website or recent news]. [Sentence 2: the connection — why partnering makes sense for both sides]. [Sentence 3: the ask — low-commitment CTA like 'would you be open to a 30-minute call?']"

Rules: no generic "I came across your website" — reference something specific. Keep it under 60 words total.

## Step 6 — Save and Confirm

Save to `./partner-scout-{date}.md` (date = YYYY-MM-DD).

Confirm to the user:
- Total candidates researched and how many scored 4-5
- Search angles used
- Top 3 partners by score with a 1-sentence rationale
- Note: outreach openers are starting points — personalize with recent news or mutual connections before sending

## Error Handling

| Error | Action |
|---|---|
| Partnership type too vague | Ask: "Can you clarify — are you looking for resellers, technology integrations, co-marketing partners, or referral partners? (or a mix?)" |
| Fewer than 5 candidates found | Run additional search angles; notify user |
| No warm intro paths found | Note "cold outreach required" for those candidates |
| Candidate is a competitor | Flag with note "⚠ May compete in [area]" — let user decide |
| Website returns 404/blocked | Use search snippet data only; mark confidence as Low |
| Candidate in excluded list | Remove silently; mention exclusion count in summary |
