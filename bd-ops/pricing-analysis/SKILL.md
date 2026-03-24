---
name: pricing-analysis
description: Research competitor pricing and generate a competitive pricing comparison report. Triggers on phrases like "pricing analysis", "competitor pricing", "how does my pricing compare", "competitive pricing research", "pricing benchmarking", "pricing competitive intelligence".
license: MIT
compatibility: Designed for Claude Code
---

# /pricing-analysis

Research competitor pricing pages, extract plan details and features, and produce a competitive pricing comparison report with positioning map, gaps analysis, and recommendations.

## Step 1 — Gather Inputs

Ask the user for the following before proceeding.

**Required:**
- Your product/service name
- Your current pricing (tiers, prices, features, billing cycle) — paste or describe

**Optional (ask, don't block on):**
- List of competitors to analyze (names, or URLs to their pricing pages)
- Market segment focus: SMB / mid-market / enterprise (or all)
- Specific questions to answer (e.g., "Am I priced too high for SMB?", "What does competitor X include that I don't?")
- Number of competitors to research (default: 5, max: 10)

If competitors are not provided, use WebSearch to find the top competitors for the user's product category.

## Step 2 — Discover Competitors (if not provided)

If the user did not provide a competitor list:

1. Search: `"{product name}" competitors`, `alternatives to "{product name}"`, `"{category}" software comparison`
2. Look for: G2 comparison pages, Capterra alternatives, ProductHunt alternatives, review site comparison articles
3. Extract top 5 competitor names from results
4. Confirm the list with the user before researching: "I found these competitors — shall I analyze all of them, or remove any?"

## Step 3 — Research Each Competitor

For each competitor, run these steps:

### 3a — Find the Pricing Page
Search: `site:{competitor-domain} pricing`, or `"{competitor name}" pricing page`
If competitor URL was provided directly, use it.

### 3b — Fetch the Pricing Page
Use WebFetch to pull the pricing page content. Extract:
- Plan names (e.g., Starter, Pro, Business, Enterprise)
- Price per plan (monthly and annual if both shown)
- Annual discount percentage (if shown)
- Key features listed per plan
- Usage limits (seats, API calls, storage, projects, etc.)
- Free tier or free trial details (trial length, credit card required?)
- Enterprise pricing signals (custom pricing, "contact us")
- Notable discounts (nonprofit, startup, student)

### 3c — Assign Confidence Level
| Confidence | Criteria |
|---|---|
| High | Pricing scraped directly from public pricing page |
| Medium | Pricing inferred from blog posts, reviews, or case studies |
| Low | No public pricing — enterprise-only or pricing not found |

If pricing is not publicly available, note "Pricing not public — enterprise custom" and move on.

## Step 4 — Build the Analysis

### Section 1 — Pricing Matrix

Table comparing your product vs all competitors:

| Plan / Tier | Your Product | Competitor A | Competitor B | ... |
|---|---|---|---|---|
| Entry price (monthly) | $X | $Y | $Z | |
| Entry plan features | list | list | list | |
| Mid-tier price | $X | $Y | $Z | |
| Mid-tier features | list | list | list | |
| Enterprise | Custom | Custom | $Y/mo | |
| Free tier | Yes/No | Yes/No | Yes/No | |
| Annual discount | X% | Y% | Z% | |

### Section 2 — Positioning Map (Table Format)

Describe positioning across two dimensions: price (Low / Mid / Premium) vs feature richness (Basic / Balanced / Full-featured).

| Company | Price position | Feature richness | Segment focus |
|---|---|---|---|
| Your product | Mid | Balanced | SMB/Mid-market |
| Competitor A | Low | Basic | SMB |
| ... | | | |

Include a 2-3 sentence narrative on where your product sits relative to the market.

### Section 3 — Gaps Analysis

Two sub-sections:

**What competitors offer that you don't:**
| Feature / Capability | Offered by | Missing from your product |
|---|---|---|
| [feature] | Competitor A, B | Yes |
| ... | | |

**What you offer that competitors don't:**
| Feature / Capability | Your product | Missing from competitors |
|---|---|---|
| [feature] | Yes | Competitors A, C |
| ... | | |

### Section 4 — Pricing Strategy Notes

2-3 paragraphs analyzing:
- Who plays the cheapest / volume strategy
- Who plays the premium / feature richness strategy
- Where you're currently positioned and whether it's intentional
- Any pricing signals (e.g., competitor recently raised prices, new free tier launched)

### Section 5 — Recommendations

Numbered list of actionable recommendations:
1. Whether you're over- or under-priced for your target segment (with evidence)
2. Packaging opportunities (features to move to higher tier, or to add as upsell add-ons)
3. Free tier / trial recommendations based on competitive landscape
4. Annual discount positioning (are you at market? above? below?)
5. Any specific pricing moves to consider (price increase, entry tier reduction, enterprise floor)

## Step 5 — Save and Confirm

Save to `./pricing-analysis-{date}.md` (date = YYYY-MM-DD).

Confirm to the user:
- Competitors analyzed (with confidence level for each)
- Any competitors where pricing was not found
- Key finding in one sentence (e.g., "You're priced at market for SMB but higher than average for self-serve entry tier")

## Error Handling

| Error | Action |
|---|---|
| No product pricing provided | Ask: "Can you share your current pricing tiers, prices, and key features?" |
| Competitor pricing page returns 403/blocked | Note "Pricing page blocked — medium confidence" and use search snippets instead |
| Competitor has no public pricing | Mark as "Pricing not public" with Low confidence; note enterprise-custom signal |
| Fewer than 3 competitors found | Notify user and ask if they want to add more manually |
| Pricing data contradicts across sources | Use most recent source; note discrepancy |
