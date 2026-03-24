---
name: expansion-playbook
description: Generate a market expansion strategy document for entering a new geography or customer segment. Triggers on phrases like "expansion playbook", "market expansion strategy", "how do we enter this market", "expand into Europe", "go-to-market for new region", "new market entry plan", "international expansion strategy".
license: MIT
compatibility: Designed for Claude Code
---

# /expansion-playbook

Research a target market and generate a comprehensive market expansion strategy document — including market assessment, entry strategy, go-to-market plan, regulatory overview, resource plan, and risk register.

## Step 1 — Gather Inputs

Ask the user for the following.

**Required:**
- Current market: geography, customer segment, and industry (e.g., "US mid-market SaaS companies")
- Target expansion market: geography or new segment (e.g., "UK and Western Europe" or "enterprise accounts")
- Company stage + resources: team size and rough budget range

**Optional (ask, don't block on):**
- Known local partners or contacts in the target market
- Regulatory environment concerns
- Prior expansion attempts and what happened
- Timeline (e.g., "want to be generating revenue in 12 months")
- Preferred entry mode (direct / channel / marketplace / local entity) — or ask Claude to recommend

## Step 2 — Research the Target Market

Use WebSearch to gather intelligence. Run these searches:

**Market size and growth:**
- `"{target_market}" market size {current_year}`
- `"{target_market}" TAM SaaS OR software market {current_year}`
- `"{target_geography}" B2B software market growth rate`

**Competitive landscape:**
- `"{product_category}" companies in "{target_geography}"`
- `top "{product_category}" vendors "{target_geography}"`
- `"{industry}" software startups "{target_geography}" funded {current_year}`

**Regulatory and compliance:**
- `"{target_geography}" data residency requirements software`
- `"{target_geography}" business registration foreign company`
- `"{target_geography}" GDPR OR data protection {industry} {current_year}` (for EU markets)
- `"{target_geography}" VAT OR tax software company`

**Distribution and buying behavior:**
- `how do companies buy B2B software in "{target_geography}"`
- `"{target_geography}" software procurement channels enterprise`
- `"{target_geography}" tech ecosystem startup hubs`

**Hiring landscape:**
- `"{target_geography}" software sales hiring market {current_year}`
- `average AE salary "{target_geography}" SaaS`

Synthesize findings into factual summaries for each section. Note source credibility and flag any information that may be outdated.

## Step 3 — Generate Expansion Playbook

Produce a comprehensive document with these sections:

### Executive Summary
- Target market (1 sentence)
- Strategic rationale: why this market, why now (2-3 sentences)
- Recommended entry approach (1 sentence)
- Timeline to first revenue
- Estimated investment required (range)
- Top 2 risks

### Market Assessment

**Size and growth:**
- Total Addressable Market (TAM) in target geography
- Serviceable Available Market (SAM) — realistic slice you can target
- Growth rate and trend direction
- Market maturity: emerging / growing / mature / declining

**Competitive landscape:**
| Competitor | HQ | Est. Market Share | Positioning | Key Strength | Vulnerability |
|---|---|---|---|---|---|
| {competitor 1} | {country} | {share or "unknown"} | {positioning} | {strength} | {weakness} |

List 4-6 local and international competitors. Note any that are direct threats in the target geography.

**Opportunity sizing:**
Estimate potential revenue in years 1, 2, 3 based on: market size × your realistic capture % at your ACV.

### Entry Strategy

**Recommended mode:** {direct sales / channel partners / marketplace / local entity / partnership}

**Rationale:** Why this mode for this market at this stage (3-5 sentences).

**Trade-offs vs alternatives:**
| Mode | Pros | Cons | Recommended? |
|---|---|---|---|
| Direct sales | Full control, higher margin | Slow, high cost | Only if budget allows |
| Channel partners | Fast, local knowledge | Margin share, less control | ✓ Recommended for year 1 |
| Marketplace | Low cost, fast | Limited differentiation | Complement in year 2 |
| Local entity | Full commitment | Expensive, slow to set up | Year 3+ |

### Local Partner Map

Recommend 3-5 partner types or specific companies for market entry:

| Partner Type | Why | Example Companies | Outreach Suggestion |
|---|---|---|---|
| Systems integrators | Distribution + credibility | {examples} | Reach out via LinkedIn to their VP of Partnerships |
| Industry associations | Credibility + leads | {examples} | Join as a vendor member |
| Complementary SaaS | Co-sell / referral | {examples} | Propose integration + referral agreement |

### Go-to-Market Plan

**Phase 1 — Test (Months 0-3):**
- Activities: hire 1 local BDR or fractional rep, identify 50 ICP accounts, run 10 discovery calls
- Target: 3-5 qualified opportunities, 1 pilot customer
- Resources: {headcount}, {budget estimate}
- Success metrics: # of discovery calls completed, pipeline created, conversion to pilot

**Phase 2 — Scale (Months 3-12):**
- Activities: hire AE + SE, activate 2 channel partners, attend 1-2 local events
- Target: {revenue target}, {customer count}
- Resources: {headcount}, {budget estimate}
- Success metrics: ARR, CAC in new market, partner-sourced pipeline %

**Phase 3 — Optimize (Months 12+):**
- Activities: localize product (language, compliance), build local customer success, explore local entity
- Target: {revenue target}, {NPS target}
- Resources: {headcount}, {budget estimate}
- Success metrics: NRR, expansion ARR, market share estimate

### Regulatory and Compliance

Key requirements for operating in {target_geography}:
| Requirement | Description | Timeline to comply | Who to engage |
|---|---|---|---|
| Data residency | {e.g., GDPR Article 44 — data transfers require SCCs} | Before first customer | Privacy counsel |
| Business registration | {requirements for foreign company} | 1-3 months | Local corporate attorney |
| VAT/tax | {VAT registration threshold and requirements} | Per local law | Tax advisor |
| Sector-specific | {any industry-specific regulations} | As applicable | Industry regulator |

*Note: This is a general overview, not legal advice. Engage qualified local counsel before operating.*

Recommend 2-3 types of advisors to engage (generic — no specific firms): local corporate attorney, privacy/data counsel, tax advisor.

### Resource Plan

**Headcount needed:**
| Role | Local or Remote | Timeline | Est. Cost Range |
|---|---|---|---|
| Sales Development Rep (local) | Local preferred | Month 1 | ${range}/year |
| Account Executive | Local preferred | Month 3 | ${range}/year |
| Solutions Engineer | Remote (initially) | Month 3-6 | ${range}/year |
| Customer Success | Remote | Month 6 | ${range}/year |

**Budget estimate (Year 1):**
| Category | Low | High |
|---|---|---|
| Headcount | ${low} | ${high} |
| Events and travel | ${low} | ${high} |
| Legal and compliance | ${low} | ${high} |
| Marketing localization | ${low} | ${high} |
| **Total** | **${total_low}** | **${total_high}** |

**Tooling:**
- Local payment processing (e.g., Stripe with {currency} support)
- Localization (product strings, contracts, invoices)
- Local customer support coverage

### Risk Register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Slow market adoption (buying culture unfamiliar) | M | H | Start with English-speaking segment; warm intros via partners |
| Regulatory complexity delays launch | M | H | Engage legal counsel in month 1; build compliance into timeline |
| Difficulty hiring local talent | L-M | M | Use fractional / contractor model first; work with local recruiter |
| Strong local incumbent | H | M | Lead with differentiation; target accounts the incumbent ignores |
| Currency / FX risk | L | M | Invoice in local currency; hedge if ARR > $1M in market |

### Success Metrics

| Phase | Metric | Target |
|---|---|---|
| Phase 1 (0-3 mo) | Discovery calls completed | 10 |
| Phase 1 (0-3 mo) | Qualified opportunities created | 5 |
| Phase 1 (0-3 mo) | Pilot customers | 1 |
| Phase 2 (3-12 mo) | ARR from new market | ${target} |
| Phase 2 (3-12 mo) | New customers | {n} |
| Phase 2 (3-12 mo) | Partner-sourced pipeline % | >30% |
| Phase 3 (12+ mo) | Net Revenue Retention | >110% |
| Phase 3 (12+ mo) | Local NPS | >40 |

## Step 4 — Save Output

Save to `./expansion-playbook-{target-market-slug}-{date}.md` where `{target-market-slug}` is a lowercase, hyphenated version of the target market name (e.g., `uk-western-europe` or `enterprise`).

Confirm to the user:
- Target market covered
- Sections included
- Estimated time to read (~15-20 min document)
- File saved location
- Recommended next steps: "Start with the Local Partner Map — those conversations will validate your entry strategy assumptions fastest"

## Error Handling

| Error | Action |
|---|---|
| Target market too vague | Ask: "Can you be more specific? (e.g., 'UK and Ireland', 'DACH region', 'Southeast Asia')" |
| No company stage given | Use generic resource estimates; note "Adjust budget ranges based on your actual runway" |
| Web search returns limited results | Note "Limited public data found — supplement with primary research (customer interviews, analyst calls)" |
| Market already crowded | Flag clearly in competitive section; adjust entry strategy to differentiation play |
| Regulatory complexity very high | Add a "Regulatory Risk" section; recommend phased approach: advisory customers first |
