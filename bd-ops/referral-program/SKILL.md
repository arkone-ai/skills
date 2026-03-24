---
name: referral-program
description: Design a customer referral program with incentive options, email templates, and launch plan. Triggers on phrases like "referral program", "design a referral scheme", "customer referral incentives", "build a referral program", "referral email templates", "how to launch a referral program", "word-of-mouth program".
license: MIT
compatibility: Designed for Claude Code
---

# /referral-program

Design a complete customer referral program — mechanics, incentive options with break-even math, program tiers, tooling recommendations, launch plan, and three ready-to-send email templates.

## Step 1 — Gather Inputs

Ask the user for the following.

**Required:**
- Product/service description (what you sell and to whom)
- Current customer base size and profile (who your best customers are)

**Optional (ask, don't block on):**
- Incentive budget — rough range or "TBD"
- Preferred incentive type: `cash` / `credits` / `gift cards` / `swag` / `charity` (or ask Claude to design options)
- Existing customer advocacy level: do customers already refer you organically?
- Known referral conversion rate (what % of referred leads convert to customers)
- Target number of referrals per month
- Current CAC (Customer Acquisition Cost) if known

## Step 2 — Brand Config Discovery

Check for brand configuration in this order:

1. `~/.claude/brand-config.json`
2. Ask the user (only if generating collateral — for email templates, ask for company name and primary color)

Brand config format:
```json
{
  "company_name": "Acme",
  "primary_color": "#0066CC",
  "logo_path": "~/assets/logo.png",
  "website": "https://acme.com"
}
```

Use brand config for: company name in email templates, brand voice/tone alignment.

If no brand config: ask for company name; proceed without design assets.

## Step 3 — Design Program Mechanics

### Referral Tracking

Explain the options for tracking referrals (choose based on user's tech stack and budget):

| Method | How it works | Best for |
|---|---|---|
| Unique referral link | Each customer gets a unique URL with their ID as a parameter | Easiest to set up; works for SaaS with online signup |
| Referral code | Customer shares a personal code; referee enters at signup | Works for any product type |
| Email forward | Customer forwards a special email; tracked via unique link inside | High-friction but personal |
| Tool-generated (recommended) | Use ReferralHero, Rewardful, Viral Loops — full tracking built in | Best for automation and reporting |

Recommend the simplest approach that fits the user's described stack.

### Eligibility

Who can refer:
- Option A: All active customers (broadest reach)
- Option B: Paying customers only (higher quality referrals)
- Option C: Customers who have been active for ≥ 90 days (reduces risk of low-quality referrals)

Recommend based on customer base size and advocacy level.

### Referral Qualification Criteria

What counts as a successful referral — present 3 options and recommend one:
| Trigger | Description | Recommended for |
|---|---|---|
| Demo booked | Low bar — easy to hit, but lower quality | Early programs trying to build momentum |
| Trial started | Medium bar — shows intent | SaaS with free trial |
| Paid conversion | High bar — best ROI | Programs with strong customer trust |

## Step 4 — Design Incentive Structure

Present 3 incentive options with break-even math for each.

Ask for or estimate: current CAC, ACV (annual contract value), and referral conversion rate.
If unknown, use defaults: conversion rate = 20%, CAC = $1,000, ACV = $5,000.

### Option A — Double-Sided Cash/Credit

Referrer gets: ${X} cash or account credit
Referee gets: ${Y} off first month or free month

Break-even math:
```
Cost per referral = ${X} (referrer reward) + ${Y} discount value (referee reward)
Conversion rate = {rate}%
CAC via referral = (${X} + ${Y}) / {rate}
Compare to current CAC: ${current_CAC}
If CAC via referral < current CAC: ✓ Profitable
```

Suggest amounts based on ACV:
- ACV < $2,000: referrer $50–$100, referee 1 month free
- ACV $2,000–$10,000: referrer $100–$300, referee $200 off
- ACV > $10,000: referrer $500–$1,000, referee 1 month free or 10% off year 1

### Option B — Referrer-Only Escalating

Referrer gets escalating rewards per successful referral:
- 1st referral: $50
- 3rd referral: $150 (cumulative $350)
- 5th referral: $300 (cumulative $800)
- 10th+ referral: $500 each

Break-even math:
```
Average reward per conversion = $800 / 5 = $160 (first 5 conversions)
CAC via referral = $160 / {conversion_rate}
```

Best for: programs with a few highly connected customer champions.

### Option C — Charity Donation Model

Referrer picks a charity; you donate ${Z} per successful referral conversion.

Break-even math:
```
Cost per referral = ${Z} donation
CAC via referral = ${Z} / {conversion_rate}
```

Best for: mission-driven companies or customers who prefer social impact over personal gain.

Recommend Option A for most programs as the default, with Option B for companies with known champions.

## Step 5 — Design Program Tiers

For customers who become high referrers:

| Tier | Referrals Required | Perks |
|---|---|---|
| Bronze | 1 successful referral | Thank-you note + public recognition |
| Silver | 3 successful referrals | Escalated reward + early access to new features |
| Gold | 5+ successful referrals | VIP support tier + invitation to advisory board + co-marketing opportunity |

Include a tier progress tracker idea: monthly email to active referrers showing their current tier and progress.

## Step 6 — Tooling Recommendations

| Tool | Monthly Cost | Best for | Key feature |
|---|---|---|---|
| ReferralHero | $99–$299/mo | SaaS / B2C | Easy setup, leaderboard, double-sided rewards |
| Rewardful | $49–$149/mo | SaaS with Stripe | Native Stripe integration, affiliate + referral |
| Viral Loops | $49–$299/mo | B2C + SaaS | Pre-built referral campaign templates |
| DIY (UTM + CRM) | Free | Low volume | Use UTM params in referral links + CRM tracking |

Recommend tool based on user's described tech stack and budget. If budget is very tight: DIY with UTM params + a spreadsheet.

## Step 7 — Launch Plan

### Soft Launch (Week 1-2)
1. Identify top 20 customer advocates (highest NPS, most engaged, longest tenure)
2. Send personal outreach from the CEO or founder (not a mass email)
3. Goal: get 5-10 early referrers to test the mechanics and provide feedback
4. Fix any tracking or UX issues before broad rollout

### Broad Rollout (Week 3-4)
1. Send launch email to all eligible customers
2. Add referral program to onboarding sequence (triggered after 30 days of active use)
3. Add referral CTA to: product dashboard, email footer, invoices, NPS survey follow-up
4. Post about it on LinkedIn / social with customer success story

### A/B Test Suggestion
- Test: Option A (double-sided) vs Option B (referrer-only escalating) with 50/50 split of customer list
- Measure: referral rate (# of customers who share) and conversion rate (# who convert)
- Run for 60 days before declaring a winner

## Step 8 — Legal and Compliance Checklist

- [ ] FTC disclosure: referrers must disclose they receive compensation when sharing on social media or reviews
- [ ] No self-referral: program terms must prohibit creating fake accounts to earn rewards
- [ ] Fraud prevention: flag unusual patterns (many referrals from same IP, quick sign-then-cancel)
- [ ] Terms of service: add referral program clause to ToS (reward eligibility, expiration, right to modify)
- [ ] GDPR / CAN-SPAM: ensure referral emails comply with applicable email marketing law
- [ ] Reward taxation: cash rewards > $600/year (US) may require a 1099 form — consult your accountant

## Step 9 — Generate Email Templates

### Template 1: Launch Announcement (to existing customers)

```
Subject: You've been asking for this — introducing our referral program 🎁

Hi {first_name},

You've been one of our best customers, and we've noticed that many of our new customers come from word of mouth. So we're making it official.

Introducing the {Company} Referral Program: refer a friend or colleague who signs up, and you'll both get [reward].

Here's how it works:
1. Share your unique referral link: [REFERRAL_LINK]
2. Your contact signs up and becomes a paying customer
3. You get [reward] — automatically

Your referral link: [REFERRAL_LINK]

Know someone who could use {product}? Send them your link.

Thanks for being part of the {Company} community.

[Your name]
{Company}
```

### Template 2: Referral Invitation (from customer to their contact)

```
Subject: I thought you'd find this useful

Hey {first_name},

I've been using {Company} for [time period] and it's been great for [use case].

They just launched a referral program — if you sign up, we both get [reward].

Check it out here: [REFERRAL_LINK]

[Customer name]
```

### Template 3: Welcome Email (to referred prospect)

```
Subject: {Referrer_name} thought you'd love {Company}

Hi {first_name},

{Referrer_name} recommended we reach out — they thought {Company} could help with [use case].

As a referred guest, you'll get [referee_reward] when you sign up.

Here's what {Company} does: [one-line description]

Start your trial here: [SIGNUP_LINK]

Have questions? Reply to this email — we're happy to help.

{Company} team
```

## Step 10 — Save Output

Save program design to `./referral-program-{date}.md`:
- All mechanics, incentive options, and break-even math
- Tier structure
- Tooling recommendations
- Launch plan
- Legal checklist
- All 3 email templates

Confirm to the user:
- Recommended incentive option and why
- Recommended tool based on their stack
- Suggested first action: "Start by identifying your top 20 advocates — send the launch announcement to them first"
- File saved

## Error Handling

| Error | Action |
|---|---|
| No CAC provided | Use industry benchmark of $1,000; note "Update CAC in break-even math for accuracy" |
| No ACV provided | Ask once; if skipped, use $3,000 as default |
| Budget "TBD" | Design all three options; note budget impact per option |
| Very small customer base (<50) | Note "With fewer than 50 customers, focus on manual champion outreach rather than a formal program — a formal launch may feel premature" |
| B2B enterprise sale (complex, long cycle) | Adjust: referral program works best at POC stage; referrers should be end-users not procurement |
