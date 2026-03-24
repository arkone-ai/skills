---
name: pricing-sheet
description: Generate a branded pricing comparison sheet (PDF or Markdown). Triggers on phrases like "create pricing sheet", "pricing table", "pricing comparison", "generate pricing PDF", "pricing tiers doc".
license: MIT
compatibility: Designed for Claude Code
---

# /pricing-sheet

Generate a branded pricing comparison sheet with tier comparison, feature checkmarks, add-ons, FAQ, and CTA — output as PDF (via puppeteer) or Markdown fallback.

## Step 1 — Gather Inputs

Ask the user for the following. Collect all required fields before proceeding.

**Required:**
- Product/service name
- Pricing tiers — for each tier collect:
  - Tier name (e.g., Starter, Pro, Enterprise)
  - Price (e.g., $49/mo, $499/yr, Contact us)
  - Billing cycle (monthly / annual / one-time / custom)
  - Features list (bullet points — what's included)

**Optional (ask, don't block on):**
- Competitor pricing for a comparison column
- Target audience per tier (e.g., "for small teams", "for scaling companies")
- Discount policy (e.g., "20% off annual", "volume discounts available")
- Free trial or freemium tier details
- Add-ons (name, price, description)
- Tagline for the product

If the user doesn't provide optional fields, omit those sections from the output.

## Step 2 — Brand Config Discovery

Check for existing brand configuration in this order:

1. **User-provided path** — if the user specifies a brand config file, use it
2. **Project-level** — `./brand-config.json` in current working directory
3. **Global config** — `~/.claude/brand-config.json`
4. **Ask the user** — if no config found, ask for the details below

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

If no config exists, ask:

| Question | Required | Default |
|---|---|---|
| Company name | Yes | — |
| Logo file path (PNG/SVG) | No | Generate without logo |
| Primary brand color (hex) | No | `#1a73e8` |
| Secondary brand color (hex) | No | `#174ea6` |
| Accent color (hex) | No | `#34a853` |
| Footer/confidentiality text | No | `Pricing — {company_name}` |

After collecting, offer to save to `~/.claude/brand-config.json`. Always ask permission before writing.

Apply brand assets:
| Asset | Where |
|---|---|
| Logo | Top-left of header |
| Primary color | Headings, CTA buttons, table header row |
| Secondary color | Subheadings, tier name row |
| Accent color | "Most Popular" badge, checkmarks |
| Footer text | Bottom of every page |

## Step 3 — Structure the Pricing Sheet

Build the document with these sections in order:

### Header
- Product name (large heading)
- Tagline (if provided), subtitle text
- Company logo (if available)

### Tier Comparison Table
- Columns = pricing plans (one column per tier)
- Rows = features (union of all features across tiers)
- Feature availability: ✓ (included) or — (not included)
- Price row: show price with billing cycle
- If annual billing: show monthly equivalent and total annual cost
- "Most Popular" badge on the recommended tier (ask user which tier, or infer from middle tier)
- Target audience label under tier name (if provided)

### Competitor Comparison (optional)
- Only include if competitor pricing was provided
- Table with columns: Feature | Your Product | Competitor A | Competitor B
- Note confidence level if pricing is inferred vs. publicly listed

### Add-ons Table (optional)
- Only include if add-ons were provided
- Columns: Add-on Name | Price | Description

### Discount Policy (optional)
- Short paragraph or bullet list
- Include free trial / freemium details here too

### FAQ Section
- 2–4 common pricing questions. Generate these based on the product type:
  - "Can I switch plans later?" → Yes, upgrade/downgrade anytime.
  - "Do you offer annual discounts?" → Use provided discount policy or generic answer.
  - "What happens after my free trial?" → Use provided trial details or omit.
  - "Is there a setup fee?" → Generate a sensible default answer.

### Call to Action
- One CTA per tier (try free / book demo / contact sales) — infer from tier type:
  - Freemium/trial tier → "Start for free"
  - Self-serve paid → "Get started"
  - Enterprise / Contact us → "Book a demo" or "Contact sales"

## Step 4 — Generate Output

### Primary: HTML → PDF via puppeteer

Build an HTML file with inline CSS using brand colors and font. Then generate PDF:

```bash
node -e "
const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(require('fs').readFileSync('/tmp/pricing-sheet.html', 'utf8'));
  await page.pdf({ path: './pricing-sheet-$(date +%Y-%m-%d).pdf', format: 'A4', printBackground: true });
  await browser.close();
})();
"
```

If puppeteer is not installed:
```bash
npm install puppeteer --save-dev
```

### Fallback: Markdown table

If puppeteer fails or is unavailable, generate a clean Markdown file with:
- Pipe tables for tier comparison
- Section headers
- Checkmark symbols (✓ / —)

Save to `./pricing-sheet-{date}.md`

## Step 5 — Save and Confirm

Save the output to:
- PDF: `./pricing-sheet-{date}.pdf` (date = YYYY-MM-DD)
- Markdown fallback: `./pricing-sheet-{date}.md`

Confirm to the user:
- File path and format saved
- Number of tiers included
- Whether competitor comparison was included
- Remind them to review FAQ answers and CTAs before sharing

## Error Handling

| Error | Action |
|---|---|
| No tiers provided | Ask: "Please list your pricing tiers — at least one with a name, price, and features." |
| puppeteer not found | Offer to install with npm, or fall back to Markdown |
| Logo file not found | Skip logo, note it in output: "Logo not included — file not found at {path}" |
| No brand config and user skips | Use defaults: `#1a73e8` / `#174ea6` / `#34a853`, no logo |
| Price format unclear | Ask: "Should {tier} show as monthly, annual, or both?" |
| Competitor prices not verified | Add note: "⚠ Competitor pricing sourced from public pages — verify before publishing" |
