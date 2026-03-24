---
name: channel-partner-plan
description: "Generate a branded channel partner program document for resellers, referral partners, technology partners, agencies, or OEMs. Use this skill when: 'channel partner program', 'partner program document', 'reseller program', 'referral partner plan', 'partner tier structure'. Also trigger for: 'build partner program', 'partner agreement template', 'OEM partner plan', 'agency partner program'."
license: MIT
compatibility: Designed for Claude Code
---

# Skill: channel-partner-plan

Generate a comprehensive branded channel partner program document — covering partner tiers, revenue model, onboarding, enablement, co-marketing, and rules of engagement.

## When to use
- User is building or formalizing a channel partner program
- User needs a document to recruit resellers, referral partners, agencies, or technology partners
- User wants to define partner tiers, commission structures, or co-marketing terms

## Step 1: Gather inputs

### Required inputs
| Input | Description |
|---|---|
| Partner type | `reseller` / `referral` / `technology` / `agency` / `OEM` |
| Target market the partner serves | Who their customers are (e.g., "mid-market SaaS companies in EMEA") |
| Your product/service | What partners will be selling or integrating |

### Optional inputs
| Input | Default |
|---|---|
| Revenue share model | Derive a reasonable model based on partner type |
| Partner tier structure | Silver / Gold / Platinum (standard) |
| Onboarding timeline | 4-6 weeks (standard) |
| Co-marketing budget | Mention MDF eligibility without specifying amount |
| Existing partners to reference | None |

## Step 2: Brand Config Discovery

Check for brand configuration in this order:
1. User-provided path
2. `./brand-config.json` in the current working directory
3. `~/.claude/brand-config.json`
4. Ask the user

Brand config format:
```json
{
  "company_name": "Acme Corp",
  "logo_path": "/path/to/logo.png",
  "primary_color": "#1a73e8",
  "secondary_color": "#174ea6",
  "accent_color": "#34a853",
  "font": "Inter",
  "footer_text": "Confidential — Acme Corp",
  "website": "https://acme.com"
}
```

If no config found, ask for company_name (required) and primary_color (optional, default `#1a73e8`). Offer to save to `~/.claude/brand-config.json`.

## Step 3: Build the document structure

Construct the partner program document with these sections:

### Section 1: Program Overview
- What the program is: a partnership opportunity for {partner type}s to {sell/refer/integrate} {product}
- Who it's for: describe the ideal partner profile in 2-3 sentences
- Why partnering creates value: 3 bullet points — revenue opportunity, product fit for their customers, support they'll receive

### Section 2: Partner Profiles (Who Qualifies)
Define the ideal partner:
| Criterion | Requirement |
|---|---|
| Company type | {e.g., systems integrator, digital agency, IT reseller} |
| Minimum size | {e.g., 5+ employees, $500K+ ARR} |
| Geographic focus | {e.g., North America, EMEA, global} |
| Customer base | {e.g., serves SMB SaaS companies, enterprise finance teams} |
| Technology alignment | {e.g., already sells Salesforce, HubSpot, or similar} |

### Section 3: Partner Tiers
Create a 3-tier structure with a comparison table:

| Feature | Silver | Gold | Platinum |
|---|---|---|---|
| Requirements | 1-2 deals/quarter | 3-5 deals/quarter + certification | 6+ deals/quarter + dedicated customer base |
| Commission / referral fee | {e.g., 15%} | {e.g., 20%} | {e.g., 25%} |
| Marketing Development Funds | No | Yes ($X/quarter) | Yes ($Y/quarter) |
| Technical support | Email (48hr SLA) | Priority email (24hr) | Dedicated partner rep |
| Co-sell support | No | On request | Yes |
| Partner badge | Silver badge | Gold badge | Platinum badge |
| Partner portal access | Read-only | Full | Full + sandbox |

Adjust commission percentages based on partner type:
- Reseller: 15-25% gross margin share or 20-30% discount on wholesale pricing
- Referral: 10-20% of first-year revenue
- Agency: 15-25% recurring commission on managed accounts
- Technology: Revenue share on joint customers (negotiate case-by-case)
- OEM: 20-40% of license revenue depending on exclusivity

### Section 4: Revenue Model
- Commission/referral structure: exact percentages by tier and deal type
- Deal registration process: partners register deals via [portal/email/form] to protect margins
- Rules of engagement (direct vs channel protection): "Registered deals are protected for 90 days. Direct sales team will not engage registered accounts without partner notification."
- Payment terms: commissions paid within 30 days of customer payment; referral fees paid on customer activation

### Section 5: Partner Onboarding

Steps to become a partner:

| Step | Activity | Timeline |
|---|---|---|
| 1 | Application — complete partner application form | Day 0 |
| 2 | Approval — {company} reviews application | Days 1-5 |
| 3 | Onboarding call — welcome call + account setup | Week 1 |
| 4 | Certification — complete product training (self-paced) | Weeks 2-3 |
| 5 | First deal — complete first registered deal with partner support | Weeks 4-6 |

Required training: {product training modules}, {compliance/legal review}, {demo certification}

### Section 6: Enablement Package

What {company} provides to partners:
- Sales decks and one-pagers (co-branded)
- Demo environment with sandbox access (Gold/Platinum)
- Technical documentation and integration guides
- Case studies and customer stories
- Partner portal with deal registration, marketing assets, and reporting
- Dedicated Slack channel for Gold/Platinum partners
- Quarterly partner webinars with product updates

### Section 7: Co-Marketing

| Activity | Who funds | Eligibility |
|---|---|---|
| Joint webinar | Split 50/50 | Gold and Platinum |
| Event sponsorship | MDF eligible | Platinum |
| Co-branded content | {company} funded | All tiers |
| Case study | {company} led | Any partner with a joint customer |
| Email campaigns | Partner list, {company} content | Gold and Platinum |

MDF (Market Development Funds): Available to Gold and Platinum partners. Submit a plan for approval 30 days before the activity. Funds paid after activity completion with receipts.

### Section 8: Rules of Engagement

- Deal registration protects partners for 90 days — direct sales will not engage a registered account
- Territory rights: non-exclusive unless negotiated separately at Platinum level
- Conflict resolution: escalate to Partner Manager within 5 business days
- Poaching protection: {company} will not recruit a partner's employees during the partnership and for 12 months after

### Section 9: Next Steps

How to get started:
1. Apply at {website}/partners or email {partner contact email}
2. Expect a response within 5 business days
3. Questions? Contact: {partner manager name/email}

## Step 4: Generate the document

### Approach A: HTML → PDF via puppeteer
```bash
npm list puppeteer 2>/dev/null || npm install puppeteer
```
Render as styled HTML with brand colors, logo, and professional formatting. Table of contents on page 1. Convert to PDF. Save to `./channel-partner-plan-{YYYY-MM-DD}.pdf`.

### Approach B: Markdown fallback
If puppeteer fails, save as `./channel-partner-plan-{YYYY-MM-DD}.md`. Tell user to install puppeteer for PDF output.

## Step 5: Output summary

```
Channel Partner Program Document Generated
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Partner type:  {type}
Tiers:         Silver / Gold / Platinum
Format:        PDF / Markdown
File:          {path}
Brand:         {brand config applied or default colors}
```

## Error handling

| Error | Action |
|---|---|
| Partner type not specified | Ask before proceeding |
| No brand config found | Use default colors, no logo |
| puppeteer install fails | Fall back to Markdown |
| Commission percentages unclear | Use the recommended defaults from Step 3 and flag them for user review |
| Output directory not writable | Try `~/Downloads/` then `/tmp/` |
