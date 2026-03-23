---
name: one-pager
description: "Generate a branded one-page company or product overview as PDF. Use this skill when: 'create one-pager', 'generate one-pager', 'make a one-page overview', 'product summary PDF', 'company overview one-pager'. Also trigger for: 'leave-behind', 'product sheet', 'company fact sheet', 'executive summary page'."
license: MIT
compatibility: Designed for Claude Code
---

# Skill: one-pager

Generate a polished, branded single-page company or product overview and export it as a PDF.

Invoke this skill when the user wants to:
- Create a one-page company overview for conferences, trade shows, or events
- Produce a leave-behind document after a sales meeting
- Generate a product sheet or fact sheet for email attachments
- Build a quick prospect intro or executive summary page
- Make a branded product summary PDF for investor or partner outreach

---

## Step 1: Gather Inputs

Ask the user for the following information. Collect everything in a single round if possible.

### Required Inputs

| Input | Description |
|---|---|
| **Company name** | The name to display in the header and throughout the document |
| **What you do** | 1-2 sentence description of the company or product |
| **Value propositions** | 3-4 bullet points explaining why someone should care |

### Optional Inputs

| Input | Description | Default if omitted |
|---|---|---|
| **Tagline** | Short punchy phrase under the company name | Omit section |
| **Target audience** | Who this one-pager is for (e.g., "CTOs at mid-market SaaS") | Generic language |
| **Key metrics / stats** | ARR, customer count, growth rate, uptime, ROI figures | Omit metrics bar |
| **Use cases** | 3-4 brief descriptions of how the product is used | Omit section |
| **Customer logos / names** | Social proof — recognizable brands or testimonial quotes | Omit section |
| **CTA** | Call-to-action: "Book a demo", "Visit website", custom URL | "Learn more at {website}" |
| **Contact info** | Email, phone, calendar link | Omit from CTA bar |
| **Footer text** | Confidentiality note, copyright, legal line | "Confidential — {company_name} {year}" |

If the user provides a URL or existing document, extract the required inputs from it and confirm before proceeding.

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

---

## Step 3: Design the One-Pager Layout

Build the layout using these sections, top to bottom. Everything MUST fit on a single page (A4 or US Letter). Prioritize whitespace and concise copy. Cut content ruthlessly if it threatens to overflow.

### Layout Sections

| Section | Content | Design Notes |
|---|---|---|
| **Header** | Logo (left) + company name + tagline (right or centered) | Use `primary_color` background, white text. Keep height under 80px. |
| **Hero** | 1-2 sentence "what you do" description | Large font (18-20px), centered, generous top/bottom padding. |
| **Value Props** | 3-4 columns (or rows on narrow layouts), each with icon placeholder + title + short description | Use a grid or flexbox layout. Icon placeholders are colored circles with emoji or initials. |
| **Metrics Bar** | Stats in a horizontal strip (e.g., "500+ customers | 99.9% uptime | 3x ROI") | `accent_color` background, white bold text, centered. Skip if no metrics provided. |
| **Use Cases / Features** | 3-4 brief bullets with bold titles | Two-column layout if space allows. Skip if not provided. |
| **Social Proof** | Customer logos arranged horizontally, or a single testimonial quote | Grayscale logo treatment if images available. Skip if not provided. |
| **CTA Bar** | Prominent call-to-action button/text + contact info | `accent_color` button or banner, large text, centered. |
| **Footer** | Website, email, confidentiality note | Small text (10px), `secondary_color` background, full width. |

### Design Constraints

- Page size: A4 (210mm x 297mm) or US Letter (8.5in x 11in) — ask user or default to Letter.
- Margins: 0 for full-bleed header/footer, 20-30px content padding for body sections.
- Font sizes: Header 24px, hero 18-20px, body 12-13px, footer 10px.
- Colors: Apply brand colors consistently. Primary for header, secondary for backgrounds, accent for CTA and highlights.
- If a logo_path is provided, embed the image. If not, use a styled text logo with the company name in bold.
- Use CSS `@page { margin: 0; size: letter; }` to control print layout.

---

## Step 4: Generate as PDF

### HTML Generation

Create a single HTML file with all CSS inlined. The HTML must:
- Be a self-contained single file (no external stylesheets or scripts)
- Use `@page` CSS to enforce single-page printing
- Embed any images as base64 data URIs if possible
- Use `overflow: hidden` on the body to prevent content spill

Save the intermediate HTML as `./one-pager-{company}-{date}.html` where `{company}` is a slugified company name and `{date}` is `YYYY-MM-DD`.

### PDF Conversion

Try conversion tools in this order:

| Priority | Tool | Command |
|---|---|---|
| 1 | Puppeteer | `npx puppeteer print ./one-pager-{name}-{date}.html ./one-pager-{name}-{date}.pdf --format=letter` or write a small Node script using `puppeteer.launch()` |
| 2 | wkhtmltopdf | `wkhtmltopdf --page-size Letter --no-outline ./one-pager-{name}-{date}.html ./one-pager-{name}-{date}.pdf` |
| 3 | Prince | `prince ./one-pager-{name}-{date}.html -o ./one-pager-{name}-{date}.pdf` |
| 4 | Fallback | Keep the HTML file and inform the user: "No PDF converter found. Open the HTML file in a browser and print to PDF." |

If using Puppeteer programmatically, use this approach:
```js
import puppeteer from 'puppeteer';
const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.goto(`file://${absoluteHtmlPath}`, { waitUntil: 'networkidle0' });
await page.pdf({ path: outputPath, format: 'letter', printBackground: true });
await browser.close();
```

### Output File

Save the final PDF to: `./one-pager-{company}-{date}.pdf`

---

## Step 5: Output Summary

After generation, present the user with:

```
One-Pager Generated
  Company:  {company_name}
  PDF:      ./one-pager-{company}-{date}.pdf
  HTML:     ./one-pager-{company}-{date}.html
  Tool:     {puppeteer|wkhtmltopdf|prince|html-only}
  Sections: {list of sections included}
```

Ask: "Would you like to adjust any section, change the layout, or regenerate with different content?"

---

## Error Handling

| Error | Action |
|---|---|
| Missing required inputs | Ask user for the missing fields before proceeding |
| Brand config file not found | Proceed with defaults and offer to save new config |
| Logo file not found at path | Warn user, fall back to text-only header |
| PDF tool not available | Try next tool in priority list; ultimately fall back to HTML |
| Content overflows one page | Trim content: shorten descriptions, reduce value props, drop optional sections |
| Image embedding fails | Use placeholder or text fallback, warn user |
| Permission error writing file | Suggest alternative path, ask user to confirm |
| HTML generation fails | Report the specific error and ask user to verify inputs |
