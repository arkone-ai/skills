---
name: competitor-analysis
description: "Research competitors and produce a structured comparison report with SWOT analysis. Use this skill when: 'analyze competitors', 'competitor research', 'competitive analysis', 'compare us to competitors', 'competitor landscape'. Also trigger for: 'competitive intelligence', 'competitor comparison', 'market competitors', 'who are our competitors'."
license: MIT
compatibility: Designed for Claude Code
---

# Skill: competitor-analysis

Research competitors using web search and produce a structured comparison report with feature matrices and SWOT analyses.

Invoke this skill when the user wants to:
- Analyze one or more competitors in their market
- Build a competitive landscape overview
- Compare their product/company against competitors
- Generate SWOT analyses for competitive positioning

---

## Step 1: Gather Inputs

Ask the user for the following before starting research. Do not proceed until you have at least the required input.

| Input | Required | Description |
|---|---|---|
| Competitor names or domains | Yes | At least 1 competitor (e.g., "Notion, Coda, Slite" or "notion.so") |
| Your product/company name | No | Anchors the comparison — your product becomes the first column |
| Dimensions to compare | No | Specific areas (e.g., "pricing, API, integrations, enterprise features") |
| Industry context | No | The market or vertical (e.g., "project management SaaS") |
| Target audience | No | Who the user sells to — frames the analysis around buyer priorities |

If the user provided all inputs inline, skip the prompt and proceed directly to Step 2.

---

## Step 2: Research Each Competitor

Use WebSearch and WebFetch tools for every competitor. Run multiple searches per competitor. If a search returns thin results, try alternate queries. Repeat the following for each competitor:

### 2.1 Company Overview
Search: `"{competitor}" company overview`, `"{competitor}" crunchbase`, `"{competitor}" about us`
Gather: what they do (one sentence), founded year, HQ, company size, funding stage/total, revenue or ARR (if available), business model.

### 2.2 Product / Service Offering
Search: `"{competitor}" features`, `"{competitor}" pricing`, `"{competitor}" product page`, `"{competitor}" site:g2.com`
Gather: core features, pricing model and tiers, target audience, deployment model (cloud/self-hosted/hybrid), platform availability (web, desktop, mobile, API).

### 2.3 Positioning and Messaging
Search: `"{competitor}" homepage`, `"{competitor}" tagline`, `"{competitor}" value proposition`
Gather: tagline/headline, how they describe themselves, primary value prop, differentiation claims, target persona in messaging.

### 2.4 Recent News (Last 6 Months)
Search: `"{competitor}" news {current year}`, `"{competitor}" funding {current year}`, `"{competitor}" launch`
Gather: funding rounds, product launches, leadership changes, partnerships, layoffs or pivots, awards. Limit to 5-8 most relevant items. Date each one.

### 2.5 Market Presence
Search: `"{competitor}" customers`, `"{competitor}" case studies`, `"{competitor}" market share`
Gather: customer base size, notable customers/logos, market share estimates, G2/Capterra rating and review count, community size (GitHub stars, Slack/Discord, social following).

### 2.6 Tech Stack / Platform Details (If Relevant)
Search: `"{competitor}" tech stack`, `"{competitor}" API documentation`, `"{competitor}" integrations`
Gather: API availability, integration ecosystem, open-source components, SDKs, security certifications (SOC 2, HIPAA, etc.).

---

## Step 3: Build Feature Comparison Matrix

After researching all competitors, build a comparison table:
- Rows = features or comparison dimensions
- Columns = your product (if provided) + each competitor
- Cell values = checkmark, X, "Partial", or brief note

Always include these standard dimensions (add more based on research):

| Dimension | Suggested rows |
|---|---|
| Core Features | The 6-10 most important features in this category |
| Pricing | Free tier, starting price, per-seat cost, enterprise pricing |
| Target Market | SMB, mid-market, enterprise, developer, consumer |
| Integrations | Key integration categories and notable integrations |
| Support | Channels (email, chat, phone), SLA, dedicated CSM |
| Deployment | Cloud-only, self-hosted, hybrid, on-premise |
| Security | SOC 2, HIPAA, SSO, RBAC, audit logs |
| API | REST, GraphQL, webhooks, rate limits |

If the user specified dimensions to compare, prioritize those.

---

## Step 4: SWOT Analysis Per Competitor

For each competitor, produce a SWOT analysis framed relative to the user's product/position:

- **Strengths** — What they do well. What gives them an advantage. Where they lead.
- **Weaknesses** — Where they fall short. Common complaints from reviews. Known gaps.
- **Opportunities** (for YOU against them) — Where you can win. Their weaknesses you can exploit. Underserved segments they ignore.
- **Threats** (they pose to YOU) — Where they could take your customers. Upcoming moves. Pricing advantage. Brand/distribution moat.

If the user did not provide their own product, frame Opportunities and Threats generically for a new entrant.

---

## Step 5: Generate the Report

Compile all research into a structured markdown report. Use this structure:

1. **Header** — Title "Competitive Analysis Report", date, industry, competitors analyzed
2. **Executive Summary** — 3-5 sentences: who leads, where gaps exist, key trends, strongest positioning opportunities
3. **Competitor Profiles** — One section per competitor with: overview table (website, founded, HQ, employees, funding, business model), 2-3 sentence description, positioning quote, key strengths (3-5 bullets), key weaknesses (3-5 bullets), recent news table (date + event)
4. **Feature Comparison Matrix** — The table from Step 3
5. **SWOT Analyses** — One per competitor in a 4-row table (Strengths, Weaknesses, Opportunities, Threats)
6. **Strategic Recommendations** — 5-8 actionable items, each referencing a specific finding, suggesting a concrete action, marked HIGH / MEDIUM / LOW priority
7. **Key Takeaways** — 3-5 bullet points for quick scanning
8. **Footer** — `*Generated by /competitor-analysis*`

---

## Step 6: Save the Report

Save to the current working directory:

```
./competitor-analysis-{YYYY-MM-DD}.md
```

If analyzing a specific market, use: `./competitor-analysis-{market-slug}-{YYYY-MM-DD}.md`

Where `{market-slug}` is the market or primary competitor name lowercased, spaces replaced by hyphens.

Tell the user the file path after saving.

---

## Output Summary

After saving, display a quick-reference summary table:

| Competitor | Top Strength | Top Weakness | Threat Level |
|---|---|---|---|
| {name} | {1-liner} | {1-liner} | High / Medium / Low |

This gives the user an at-a-glance view without opening the full report.

---

## Error Handling

| Situation | Action |
|---|---|
| Competitor not found / no results | Tell the user. Ask if they have an alternate name, domain, or URL. |
| Very little public info (stealth/early stage) | Report what you found. Note gaps explicitly. Suggest checking LinkedIn or Crunchbase directly. |
| Conflicting information across sources | Note the conflict. Present both versions. Let the user decide. |
| Pricing not publicly available | Note "Contact sales" or "Not public." Do not guess at pricing. |
| User provides only 1 competitor | Proceed with a single-competitor deep dive. Make the matrix a 2-column table (user vs competitor). |
| WebSearch or WebFetch fails | Retry once. If still failing, note the gap and continue. Never block the entire report on one failed search. |
| Too many competitors (>6) | Warn that quality decreases with volume. Suggest prioritizing 3-5. Proceed if they insist. |
| User has no product to compare against | Omit "your product" column from the matrix. Frame SWOT generically. |

---

## Important Notes

- Never fabricate information. If you cannot find something, say so explicitly.
- Date all news items. Undated news is unreliable for competitive intelligence.
- Prefer primary sources (company websites, official press releases, G2 reviews) over aggregator summaries.
- Pricing changes frequently — note when pricing was last verified and suggest the user confirm.
- The entire report should be completable in a single session. Do not ask the user to come back later.
- Keep the report actionable. Every section should help the user make a decision or take an action.
