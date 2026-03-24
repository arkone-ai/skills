---
name: pricing-model
description: "Analyze your product and recommend a pricing strategy with model options, price points, tiers, and sensitivity analysis. Use this skill when: 'pricing model', 'how should I price this', 'pricing strategy', 'what should I charge', 'build a pricing model'. Also trigger for: 'tier pricing', 'usage-based pricing', 'freemium model', 'enterprise pricing', 'pricing architecture'."
license: MIT
compatibility: Designed for Claude Code
---

# Skill: pricing-model

Analyze your product, cost structure, and target market to recommend a pricing strategy — including model options, price points, tier architecture, sensitivity analysis, and go-to-market pricing.

## When to use
- User is setting initial pricing for a new product
- User wants to evaluate whether their current pricing is right
- User is designing a pricing page, tiers, or packaging
- User wants to understand which pricing model fits their product type

## Step 1: Gather inputs

### Required inputs
| Input | Description |
|---|---|
| Product/service description | What you're selling — be specific about the core value unit |
| Cost structure | Rough COGS or delivery cost per customer (e.g., "$50/month hosting + 2 hrs support", "10% of value delivered", "marginal cost ~$0") |
| Target segment | `smb` / `mid-market` / `enterprise` (or a mix) |

### Optional inputs
| Input | Default |
|---|---|
| Current pricing | None (if repricing) |
| Competitor pricing reference | Research if not provided |
| Desired gross margin | 70%+ for SaaS (typical) |
| Customer lifetime value (LTV) data | Estimate if not provided |
| Usage or volume metrics | Needed for usage-based pricing evaluation |
| Any constraints | E.g., "can't exceed $500/mo for SMB" |

## Step 2: Evaluate pricing model options

Analyze and score 6 pricing model types for fit with this product:

### 1. Per seat / per user
**When it works:** When product value scales with the number of users; when usage is person-centric (e.g., email, CRM, project management).
**Pros:** Predictable, scales with customer growth, easy to sell.
**Cons:** Customers cap user counts; creates incentive to limit adoption; commoditizes at scale.
**Fit score for this product:** {1-5 with rationale}

### 2. Usage-based (consumption pricing)
**When it works:** When the value unit is clear and measurable (API calls, emails sent, GB stored, transactions processed).
**Pros:** Aligns price with value; low barrier to entry; scales naturally.
**Cons:** Revenue unpredictability; customers optimize to reduce usage.
**Fit score for this product:** {1-5 with rationale}

### 3. Tiered (flat monthly by feature set)
**When it works:** When different customer segments have clearly different needs; when packaging drives upsell.
**Pros:** Predictable MRR; clear upsell path; easy to understand.
**Cons:** Feature-gating can frustrate customers; requires clear tier logic.
**Fit score for this product:** {1-5 with rationale}

### 4. Outcome-based
**When it works:** When the product delivers a measurable, attributable outcome (e.g., revenue generated, cost reduced).
**Pros:** Maximum value alignment; very compelling to buyers.
**Cons:** Hard to track and audit; requires trust and data sharing; difficult to forecast.
**Fit score for this product:** {1-5 with rationale}

### 5. Freemium → paid conversion
**When it works:** When there's a viral/product-led growth motion; when the product has network effects or a broad potential user base.
**Pros:** Large top of funnel; product sells itself.
**Cons:** High infrastructure cost for free users; conversion rates often 2-5%; requires deliberate paid feature gating.
**Fit score for this product:** {1-5 with rationale}

### 6. Enterprise license (annual flat fee)
**When it works:** When serving large organizations that want budget predictability and unlimited seats.
**Pros:** Large deal sizes; predictable revenue; simpler for enterprise procurement.
**Cons:** Hard to land without existing traction; long sales cycles.
**Fit score for this product:** {1-5 with rationale}

**Recommended model:** State which model (or hybrid) is best and why in 2-3 sentences.

## Step 3: Pricing architecture

Propose a 3-tier structure (Starter / Growth / Enterprise or equivalent):

### Price math
- Minimum price = COGS / (1 - target gross margin)
- Example: COGS $20/mo, target margin 75% → minimum price = $80/mo
- Show this calculation explicitly

### Tier design

| Tier | Name | Monthly Price | Annual Price | Who it's for | Key features included | Key feature excluded (upsell) |
|---|---|---|---|---|---|---|
| 1 | Starter | ${price} | ${annual} | {segment} | {3-4 core features} | {feature that drives upgrade} |
| 2 | Growth | ${price} | ${annual} | {segment} | Everything in Starter + {key additions} | {enterprise feature} |
| 3 | Enterprise | Custom / ${price} | Annual contract | {segment} | Everything in Growth + {enterprise additions} | — |

**Annual discount:** Offer 15-20% discount for annual payment upfront (typical SaaS standard).

**Add-ons:** List 2-3 things to sell as add-ons rather than bundle:
- {e.g., Advanced analytics — $X/mo}
- {e.g., Priority support — $X/mo}
- {e.g., Additional API capacity — $X per 1M calls}

## Step 4: Sensitivity analysis

Build a 3×3 revenue grid showing monthly recurring revenue at different price × volume combinations:

|  | Low volume ({N} customers) | Mid volume ({N} customers) | High volume ({N} customers) |
|---|---|---|---|
| Low price (${price}) | $X | $X | $X |
| Mid price (${price}) | $X | $X | $X |
| High price (${price}) | $X | $X | $X |

Choose volume and price ranges that are realistic for the user's segment and stage.

**Annual ARR projection:** Show annual equivalent at each cell.
**Break-even analysis:** At what customer count does each price point cover COGS + assumed overhead?

## Step 5: Discounting policy

| Scenario | Recommended discount floor |
|---|---|
| Annual commitment | 15-20% off monthly rate |
| Multi-year (2-3 year) | 25-30% off monthly rate |
| Pilot / POC pricing | 50% off for 30-90 day pilot, capped at 1 seat/team |
| Deal size > $50K ARR | Up to 20% negotiation room |
| Deal size > $100K ARR | Up to 30% negotiation room |
| Partnership / strategic | Case-by-case, needs VP approval |

**Never discount below:** {COGS / (1 - 50%)} — the absolute floor to avoid negative contribution margin.

## Step 6: Go-to-market pricing

**Launch price vs steady-state:**
- Recommend launching at 20-30% below your target steady-state price to acquire the first 20-50 customers
- Lock early customers at launch price with a "founding customer" offer
- Announce price increases 60 days in advance with grandfathering for loyal customers

**Early customer incentives:**
- First 20 customers: founding price (guaranteed for 24 months)
- Beta / design partner: free or deep discount in exchange for case study rights and feedback commitment

**When to raise prices:**
- After achieving product-market fit signal (NPS > 40, low churn, growing word-of-mouth)
- When your close rate is consistently above 40% (a sign you may be underpriced)
- Annually: raise 5-10% for new customers (existing customers grandfathered or given 3 months notice)

## Step 7: Save output

Save to `./pricing-model-{YYYY-MM-DD}.md`.

Display the full output in the conversation:
```
Pricing Model Complete
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Product:          {description}
Segment:          {smb/mid-market/enterprise}
Recommended model: {model name}
Proposed tiers:   Starter ${price} / Growth ${price} / Enterprise custom
File:             {path}
```

## Error handling

| Error | Action |
|---|---|
| Cost structure not provided | Ask: "What does it cost you to serve one customer per month, roughly?" Accept any estimate. |
| Segment not specified | Evaluate for all three and recommend based on product description |
| Competitor pricing not provided | Use WebSearch to find public pricing pages for 2-3 competitors; note if found |
| COGS implies very low margin | Warn user and recommend they review cost structure before setting prices |
| File write fails | Display full output in conversation |
