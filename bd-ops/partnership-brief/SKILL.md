---
name: partnership-brief
description: "Generate a branded partnership proposal document with strategic rationale, mutual benefits, and go-to-market plan. Use this skill when: 'create partnership brief', 'partnership proposal', 'partner brief', 'co-marketing proposal', 'joint venture proposal'. Also trigger for: 'partner deck', 'strategic partnership document', 'channel partner proposal', 'alliance brief'."
license: MIT
compatibility: Designed for Claude Code
---

# Skill: partnership-brief

Generate a professional, branded partnership proposal document (PDF, PPTX, or Markdown) — strategic rationale, mutual benefits, integration architecture, co-marketing plan, revenue model, and go-to-market timeline.

## When to Use

- Create a partnership proposal for a potential partner company
- Draft a co-marketing or channel partner brief
- Generate a strategic alliance document with GTM plan
- Build a joint venture or referral partnership proposal

---

## Step 1: Gather Inputs

### Required

| Input | Description |
|---|---|
| **Partner company name** | The company you are proposing a partnership with |
| **Joint value proposition** | What the partnership delivers together that neither can alone |
| **Co-marketing ideas** | Joint campaigns, events, content, webinars, or integrations to co-promote |
| **Revenue model** | How money flows — referral fees, resale margin, co-sell split, licensing |

### Optional

| Input | Default if omitted |
|---|---|
| **Partner contact info** (name, title, email) | Omit contact section |
| **Integration points** | Describe conceptually based on research |
| **Mutual customers** | Omit social proof section |
| **Timeline** | Generate a reasonable phased timeline |
| **Pilot scope / duration** | Default 90-day pilot |
| **Your company info** | Pull from brand config |

If required inputs are missing, ask the user directly. Never fabricate partner company names or value propositions.

---

## Step 2: Brand Config Discovery

Look for brand configuration in the following order. Stop at the first match.

1. **User-specified path** — if the user provides a path to a brand config file, use it.
2. **Project-local** — check `./brand-config.json` in the current working directory.
3. **Global config** — check `~/.claude/brand-config.json`.
4. **Ask the user** — if none found, ask for brand details interactively.

### Brand Config JSON Schema

```json
{
  "company_name": "Acme Inc",
  "logo_path": "./assets/logo.png",
  "primary_color": "#1a1a2e",
  "secondary_color": "#16213e",
  "accent_color": "#e94560",
  "font": "Inter, Helvetica, Arial, sans-serif",
  "footer_text": "Confidential — Acme Inc 2026",
  "website": "https://acme.com"
}
```

| Field | Required | Fallback |
|---|---|---|
| `company_name` | Yes | Ask user |
| `logo_path` | No | Text-only header |
| `primary_color` | No | `#1a1a2e` |
| `secondary_color` | No | `#16213e` |
| `accent_color` | No | `#e94560` |
| `font` | No | `Inter, Helvetica, Arial, sans-serif` |
| `footer_text` | No | `Confidential — {company_name} {year}` |
| `website` | No | Omit from footer |

If brand config was not found and the user provides values interactively, offer to save them:
- "Would you like me to save this brand config to `./brand-config.json` or `~/.claude/brand-config.json` for future use?"

### Applying Brand Assets

- **Logo**: Embed in cover page header (both your logo and partner logo if available). If `logo_path` is missing, use styled text with company name in bold.
- **Colors**: Primary for headings and section borders, secondary for background fills, accent for CTAs and highlight boxes.
- **Font**: Apply to all text elements. Fall back to system sans-serif if custom font unavailable.
- **Footer**: Include on every page with branded text and page numbers.

---

## Step 3: Research the Partner

Use WebSearch to gather intelligence on the partner company. This strengthens the strategic rationale and shows due diligence.

### 3.1 Company Overview
Search: `"{partner}" company overview`, `"{partner}" crunchbase`, `"{partner}" about`
Gather: what they do (one sentence), founded year, HQ, company size, funding, business model.

### 3.2 Products and Services
Search: `"{partner}" products`, `"{partner}" features`, `"{partner}" platform`
Gather: core offerings, target market, deployment model, pricing model (if public).

### 3.3 Recent News
Search: `"{partner}" news {current year}`, `"{partner}" partnerships`, `"{partner}" announcements`
Gather: recent partnerships, product launches, funding rounds, leadership changes. Limit to 5 most relevant items.

### 3.4 Market Position
Search: `"{partner}" market share`, `"{partner}" competitors`, `"{partner}" customers`
Gather: market position, notable customers, competitive landscape, analyst coverage.

Use findings to inform the Strategic Rationale (why this partnership makes sense now) and Mutual Benefits sections. Cite specific data points where possible.

---

## Step 4: Build Document Structure

Generate these sections in order:

### 1. Cover Page
Both company names and logos (side by side or stacked), proposal title ("Strategic Partnership Proposal"), date, "CONFIDENTIAL" label, version (default v1.0).

### 2. Why Partner — Strategic Rationale
3-5 paragraphs covering: market overlap and complementary positioning, complementary capabilities (what each brings), shared customer segments, timing factors (why now — market trends, competitive pressure, expansion opportunity), reference specific findings from Step 3.

### 3. Mutual Benefits Table

| Benefit Area | Your Company | Partner Company |
|---|---|---|
| Market access | {specific benefit} | {specific benefit} |
| Technology | {specific benefit} | {specific benefit} |
| Revenue | {specific benefit} | {specific benefit} |
| Brand / credibility | {specific benefit} | {specific benefit} |
| Customer value | {specific benefit} | {specific benefit} |

Populate with concrete, specific benefits — not generic filler. Each row should answer "what does each side get?"

### 4. Integration Architecture
Describe how the two products/services connect. Include: integration type (API, embed, data sync, white-label, referral-only), data flow between systems, user experience for shared customers, technical requirements. If the partnership is non-technical (referral, co-marketing only), describe the operational workflow instead.

### 5. Co-Marketing Plan
Joint campaigns, co-branded content (whitepapers, webinars, blog posts), event partnerships (conferences, workshops), social media cross-promotion, joint case studies from pilot customers, partner directory listings. Include estimated reach or impact where possible.

### 6. Revenue Model

| Model | Structure | Example |
|---|---|---|
| Referral | Fee per qualified lead or closed deal | 10-20% of first-year contract |
| Resale | Margin on partner product sold through your channel | 20-30% margin |
| Co-sell | Shared quota, split deal value | 50/50 or 60/40 split |

Detail the specific model agreed upon (or proposed). Include: fee structure, payment terms, tracking mechanism, minimum commitments (if any), ramp period.

### 7. Go-to-Market Timeline

| Phase | Duration | Activities | Success Criteria |
|---|---|---|---|
| **Pilot** | Weeks 1-4 | Integration setup, internal enablement, select 3-5 joint customers | Integration live, sales team trained |
| **Limited Launch** | Weeks 5-12 | Co-marketing campaign, 10-20 joint deals, first case study | Pipeline generated, first closed deal |
| **Full Rollout** | Months 4-12 | Public announcement, scaled marketing, partner portal, QBRs | Revenue targets met, NPS measured |

Adjust phases based on user-provided timeline or partnership complexity.

### 8. Pilot Proposal
Scope (what will be tested), duration (default 90 days), number of joint customers (3-5), success metrics (pipeline generated, deals closed, integration uptime, customer satisfaction), resource commitment from each side, decision criteria for proceeding to limited launch.

### 9. Next Steps
Numbered list of immediate actions: review proposal internally, schedule alignment call, sign mutual NDA, finalize pilot scope, assign partnership leads, kick off pilot. Include target dates where possible.

### 10. Contact Information
Your company contact (from brand config or user input), partner contact (if provided), partnership lead names and roles.

---

## Step 5: Generate the Document

### Default: HTML → PDF (Puppeteer)

1. Install if needed: `npm install puppeteer`
2. Build complete HTML with inline CSS, brand styling throughout
3. Header: your logo (left) + partner logo or name (right). Footer: branded text + page numbers
4. Colors: primary for headings/borders, secondary for backgrounds, accent for highlights and CTA boxes
5. Tables: primary color header row, alternating white/secondary row backgrounds
6. Cover page: primary color background, white text, both company names prominent
7. `page.pdf()` settings: A4, margins 80/60/50/50px, print background, header/footer templates
8. Save to `./partnership-brief-{partner-slug}-{YYYY-MM-DD}.pdf`

### Alternative: PPTX (pptxgenjs)

If user requests slides:
1. Install if needed: `npm install pptxgenjs`
2. One section per slide, brand colors on every slide
3. Cover slide with both logos, mutual benefits as a formatted table slide, timeline as a visual roadmap slide
4. Save to `./partnership-brief-{partner-slug}-{YYYY-MM-DD}.pptx`

### Fallback: Markdown

If PDF/PPTX generation fails, output as structured Markdown:
1. Full document content with proper heading hierarchy
2. Tables formatted in GFM syntax
3. Save to `./partnership-brief-{partner-slug}-{YYYY-MM-DD}.md`

### Styling Rules

| Element | Style |
|---|---|
| H1 / H2 headings | Primary color, 24pt / 18pt, bold |
| Body text | #333, 11pt, 1.5 line-height |
| Tables | Primary color header, alternating white/secondary rows |
| Cover page | Primary color background, white text, both company names |
| Highlight boxes | Accent color left border, light accent background |
| Footer | Secondary background, small text (10px), page numbers |

---

## Step 6: Output Summary

After generating, display:

```
Partnership Brief Generated
────────────────────────────
Partner:       {partner_name}
Your Company:  {company_name}
Format:        PDF | PPTX | Markdown
Saved to:      ./partnership-brief-{partner-slug}-{date}.pdf
Sections:      10 (cover through contact info)
Revenue Model: {referral | resale | co-sell}
Pilot Duration: {duration}
Brand Config:  Applied from {source} | Defaults used
```

---

## Error Handling

| Error | Action |
|---|---|
| Missing required input | Ask user — never guess partner names or value propositions |
| Brand config not found | Ask user for company name, use color defaults |
| Brand config malformed | Warn, offer to recreate, fall back to defaults |
| Logo path missing | Skip logo, use styled text, warn user |
| Partner research returns no results | Note gaps explicitly, proceed with user-provided info only |
| Conflicting info from research | Present both versions, let user decide |
| Puppeteer not installed | Attempt `npm install puppeteer`, try PPTX, then Markdown fallback |
| pptxgenjs not installed | Attempt `npm install pptxgenjs`, fall back to Markdown |
| PDF/PPTX generation fails | Save as Markdown, inform user |
| Write permission denied | Try `~/Desktop/` as fallback path |
| Special chars in partner name | Slugify for filename (lowercase, hyphens, strip non-alnum) |
