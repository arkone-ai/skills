---
name: roi-calculator
description: "Generate a branded ROI analysis document with cost breakdown, payback period, TCO comparison, and sensitivity analysis. Use this skill when: 'calculate ROI', 'ROI analysis', 'build ROI model', 'cost-benefit analysis', 'TCO comparison'. Also trigger for: 'return on investment', 'business case document', 'savings analysis', 'payback calculator'."
license: MIT
compatibility: Designed for Claude Code
---

# Skill: roi-calculator

Generate a professional, branded ROI analysis document (PDF or Markdown) for a sales prospect — complete with cost breakdown, payback period, 3-year TCO comparison, and sensitivity analysis.

## When to Use

- Build an ROI model or cost-benefit analysis for a prospect
- Create a business case document showing projected savings and payback
- Compare total cost of ownership with vs without a solution
- Generate a branded PDF with charts a prospect can share internally

---

## Step 1: Gather Inputs

### Required

| Input | Description |
|---|---|
| **Customer company name** | The prospect receiving the analysis |
| **Company size / employee count** | Used for scaling calculations and benchmarks |
| **Current annual spend on the problem** | What the prospect spends today (labor, tools, inefficiency) |
| **Your product pricing** | Annual license, implementation, and ongoing costs |
| **Expected outcomes** | % improvement or $ savings per category |

### Optional

| Input | Default if omitted |
|---|---|
| **Implementation timeline** | Assume 3 months |
| **Implementation cost** (if separate from license) | Included in product pricing |
| **Discount scenarios** | None — show list price only |
| **Competitor pricing for comparison** | Omit competitor column |
| **Industry benchmarks** | Use conservative internal estimates |
| **Contract term** | 3 years |

If required inputs are missing, ask the user directly. Never invent spend numbers or savings percentages.

---

## Step 2: Brand Config Discovery

Check for existing brand configuration in this order:

1. **User-provided path** — if the user specifies a brand config file, use it
2. **Project-level** — `./brand-config.json` in current working directory
3. **Global config** — `~/.claude/brand-config.json`
4. **Ask the user** — if no config found, ask for the details below

### Config JSON Schema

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

### What to ask if no config exists

| Question | Required | Default |
|---|---|---|
| Company name | Yes | — |
| Logo file path (PNG/SVG) | No | Generate without logo |
| Primary brand color (hex) | No | `#1a73e8` |
| Secondary brand color (hex) | No | `#174ea6` |
| Accent color (hex) | No | `#34a853` |
| Preferred font | No | `Inter` |
| Footer/confidentiality text | No | `Confidential — {company_name}` |
| Company website | No | — |

After collecting answers, offer to save to `~/.claude/brand-config.json` so future skills pick it up automatically. Always ask permission before writing config files.

### Applying Brand Assets

| Asset | Where to apply |
|---|---|
| Logo | Header (right-aligned or centered), cover page |
| Primary color | Headings, horizontal rules, chart bars |
| Secondary color | Subheadings, table headers |
| Accent color | Highlights, savings callouts, positive-delta indicators |
| Font | All text — fall back to system sans-serif if unavailable |
| Footer text | Bottom of every page |

---

## Step 3: Calculate ROI

Perform all calculations and show the math so the prospect can verify every number.

### 3a. Current State Costs (Annual)

Itemize the prospect's existing costs:

| Cost Category | How to Calculate |
|---|---|
| **Labor** | Headcount affected x avg salary x % time on problem |
| **Tools / software** | Current tool licenses, maintenance, integrations |
| **Inefficiency / rework** | Error rate x cost-per-error, or estimated waste hours x rate |
| **Opportunity cost** | Revenue delayed or lost due to current process limitations |
| **Total Current Cost** | Sum of above |

### 3b. Projected State with Solution

| Cost Category | How to Calculate |
|---|---|
| **Solution license** | Annual subscription or amortized one-time cost |
| **Implementation** | One-time cost spread over contract term if relevant |
| **Ongoing support / training** | Annual cost |
| **Remaining labor** | Reduced headcount or reduced % time |
| **Remaining inefficiency** | Apply improvement % to rework/waste line items |
| **Total Projected Cost** | Sum of above |

### 3c. Core Metrics

| Metric | Formula |
|---|---|
| **Net Annual Savings** | Total Current Cost - Total Projected Cost |
| **Monthly Savings** | Net Annual Savings / 12 |
| **Payback Period (months)** | (Implementation Cost + First-Year License) / Monthly Savings |
| **3-Year TCO Without Solution** | Total Current Cost x 3 |
| **3-Year TCO With Solution** | (Implementation Cost) + (Total Projected Cost x 3) |
| **3-Year Net Savings** | TCO Without - TCO With |
| **ROI Percentage** | ((3-Year Net Savings - 3-Year Solution Cost) / 3-Year Solution Cost) x 100 |

Round currency to nearest dollar; round percentages to one decimal place.

---

## Step 4: Sensitivity Analysis

Build three scenarios by adjusting the projected savings:

| Scenario | Savings Multiplier | Description |
|---|---|---|
| **Conservative** | 70% of projected savings | Adoption is slower or benefits take longer to materialize |
| **Base** | 100% of projected savings | Expected outcome based on customer inputs |
| **Optimistic** | 130% of projected savings | Faster adoption, compounding effects, or expanded use cases |

Present as a table:

| Metric | Conservative | Base | Optimistic |
|---|---|---|---|
| Annual Savings | $ | $ | $ |
| Payback Period | X months | X months | X months |
| 3-Year Net Savings | $ | $ | $ |
| 3-Year ROI | X% | X% | X% |

---

## Step 5: Build Document Structure

Generate the following sections in order:

### 1. Cover Page
Your company logo, customer company name, "ROI Analysis", date, "CONFIDENTIAL" label.

### 2. Executive Summary
Two to three sentences: headline ROI percentage, payback period in months, and total 3-year savings. This is the number the champion will forward to the economic buyer — make it clear and bold.

### 3. Current State Costs
Itemized table from Step 3a. Include a subtotal row. Add a brief narrative explaining each line item.

### 4. Projected Savings with Solution
Category-by-category comparison table: Current Cost | Projected Cost | Savings | Savings %. Subtotal row with total annual savings.

### 5. Payback Period
State the payback period in months. Include a visual timeline description: a horizontal bar showing investment period vs returns period, rendered as an HTML/CSS bar chart.

### 6. 3-Year TCO Comparison
Side-by-side table: Year 1 / Year 2 / Year 3 / Cumulative for both "Without Solution" and "With Solution". Include a described bar chart comparing cumulative TCO (two bars per year, brand primary vs accent color).

### 7. Sensitivity Analysis
Three-scenario table from Step 4. Highlight the base case row.

### 8. Key Assumptions
Numbered list of every assumption made in the calculations (e.g., "Assumes 100% of affected employees adopt within 6 months", "Current labor costs based on $X average fully-loaded salary").

### 9. Methodology Note
Brief paragraph (2-3 sentences) explaining that figures are projections based on customer-provided data and stated assumptions. Include a disclaimer that actual results may vary.

---

## Step 6: Generate Document

### Default: HTML to PDF (Puppeteer)

1. Install if needed: `npm install puppeteer`
2. Build complete HTML document with inline CSS using brand config
3. Header: logo (left) + "ROI Analysis" title (right). Footer: branded text + page numbers
4. Colors: primary for headings/borders/chart bars, secondary for table headers, accent for savings highlights and positive deltas
5. Charts: use pure CSS bar charts (flexbox + percentage widths + brand colors). No external charting libraries.
   - **TCO comparison**: grouped bars (2 per year), with/without side by side
   - **Payback timeline**: single horizontal stacked bar showing investment vs cumulative savings
   - **Before/after cost comparison**: horizontal bars showing current vs projected per category
6. `page.pdf()` settings: A4, margins 80/60/50/50px, print background, display header/footer
7. Save to `./roi-analysis-{company-slug}-{YYYY-MM-DD}.pdf`

### Fallback: Markdown

If Puppeteer is unavailable or the user requests Markdown:
- Generate the full document as `.md` with tables and ASCII bar representations
- Save to `./roi-analysis-{company-slug}-{YYYY-MM-DD}.md`

### Styling Rules

| Element | Style |
|---|---|
| H1 / H2 headings | Primary color, 24pt / 18pt, bold |
| Body text | #333, 11pt |
| Tables | Secondary color header row, alternating white / #f9f9f9 rows |
| Cover page | Primary color background, white text, centered |
| Savings callouts | Accent color background, white text, large font |
| Chart bars | Primary color (current/without), accent color (projected/with) |
| Footer | Light gray background, small text, page numbers |
| Currency values | Right-aligned, monospace font for number columns |

---

## Step 7: Output Summary

```
ROI Analysis Generated
──────────────────────
Customer:        {customer_name}
ROI:             {roi_percentage}%
Payback Period:  {payback_months} months
3-Year Savings:  ${three_year_savings}
Format:          PDF | Markdown
Saved to:        ./roi-analysis-{company-slug}-{date}.pdf
```

---

## Error Handling

| Error | Action |
|---|---|
| Missing required input | Ask user — never fabricate spend numbers or savings percentages |
| Brand config not found | Ask user for company name, use color defaults |
| Brand config malformed | Warn, offer to recreate, fall back to defaults |
| Logo path missing or invalid | Skip logo, use text header, warn user |
| Savings exceed current spend | Flag as implausible, ask user to verify inputs |
| Negative ROI calculated | Show the result honestly, note that the solution costs more than it saves under these assumptions |
| Puppeteer not installed | Attempt `npm install puppeteer`, fall back to Markdown if it fails |
| PDF generation fails | Offer to save as HTML or Markdown instead |
| Write permission denied | Try `~/Desktop/` as fallback path |
| Special chars in company name | Slugify for filename (lowercase, hyphens, strip non-alphanumeric) |
