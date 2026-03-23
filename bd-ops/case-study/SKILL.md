---
name: case-study
description: "Generate a branded customer case study document. Use this skill when: 'create case study', 'write case study', 'generate customer story', 'make a success story'. Also trigger for: 'customer case study', 'client success story', 'reference story', 'customer testimonial doc'."
license: MIT
compatibility: Designed for Claude Code
---

# Case Study Generator

Generate a professionally branded customer case study as PDF, PPTX, or Markdown.

## When to Use

Invoke this skill when the user wants to create a customer case study, success story, client reference document, or customer testimonial write-up. The output is a polished, branded document suitable for sales enablement, marketing collateral, or partner communications.

## Step 1: Gather Inputs

Collect the following information from the user before generating anything.

### Required Inputs

| Input | Description |
|---|---|
| Customer/client name | The company or individual featured in the case study |
| Challenge | The problem or pain point the customer faced before your solution |
| Solution | What you provided — product, service, implementation approach |
| Results | Quantified outcomes and metrics (revenue impact, time saved, efficiency gains) |

### Optional Inputs

| Input | Default |
|---|---|
| Industry | Inferred from context or omitted |
| Company size | Omitted if not provided |
| Timeline | Omitted if not provided |
| Quote from customer | Omitted if not provided |
| Product features used | Omitted if not provided |
| Customer logo permission | Assume no unless confirmed |
| Output format | PDF |

If any required input is missing, ask the user for it. Do not fabricate metrics or results.

## Step 2: Brand Config Discovery

Locate brand configuration by checking these paths in order:

1. A path the user explicitly provides
2. `./brand-config.json` in the current working directory
3. `~/.claude/brand-config.json` in the user's home directory
4. If none found, ask the user for brand details

The brand config JSON schema:

```json
{
  "company_name": "Acme Corp",
  "logo_path": "./assets/logo.png",
  "primary_color": "#1A1A2E",
  "secondary_color": "#16213E",
  "accent_color": "#0F3460",
  "font": "Inter, Helvetica, Arial, sans-serif",
  "footer_text": "Confidential - Acme Corp",
  "website": "https://acme.com"
}
```

If the config file is found but fields are missing, prompt the user for the missing values. After collecting brand info interactively, offer to save it to `~/.claude/brand-config.json` so future runs skip this step.

When no brand config exists and the user declines to provide one, use sensible defaults: dark navy primary, white secondary, blue accent, Inter font family.

## Step 3: Structure the Case Study

Build the case study with these sections in order:

### Header
- Company logo (from brand config `logo_path`) positioned top-left
- "CASE STUDY" badge or label in the accent color, top-right or below logo
- Title line: "{Customer Name}: {One-line result summary}"

### Snapshot Bar
A horizontal bar or card row summarizing key facts at a glance:
- Customer name
- Industry
- Company size
- Products/features used
- One headline metric (the single most impressive result)

### The Challenge
Write 2-3 paragraphs describing the customer's situation before your solution. Focus on business impact — lost revenue, wasted time, operational friction. Use the user's provided details as the foundation. Do not invent specifics the user did not supply.

### The Solution
Describe what was implemented and how: which products or services were deployed, key features that addressed the challenge, implementation approach and timeline (if provided), and any integrations worth highlighting.

### The Results
Present quantified outcomes prominently. Use callout boxes or highlighted cards for key metrics. Examples:
- "3x faster processing"
- "60% cost reduction"
- "$2M saved annually"
- "99.9% uptime achieved"

Follow the callout metrics with 1-2 paragraphs of supporting narrative that adds context to the numbers.

### Customer Quote
If a quote was provided, render it as a styled pull quote block with the quote text in italics, attribution (name, title, company), and optionally a small headshot or logo beside it. If no quote was provided, omit this section entirely.

### About {Customer}
A brief 2-3 sentence company description. If the user did not provide one, ask or omit.

### Call to Action
A closing section with:
- Headline: "Ready to achieve similar results?" or "Learn more"
- Contact info or next-step URL from brand config
- Company website from brand config

## Step 4: Generate Document

### PDF (Default)
1. Build a complete HTML document with inline CSS using brand colors, fonts, and layout
2. Generate the PDF using one of these tools (try in order):
   - `puppeteer` — launch headless Chromium, render HTML, save as PDF
   - `wkhtmltopdf` — CLI tool, pass the HTML file directly
   - `prince` — CLI tool, high-quality PDF output
3. If none of these tools are available, fall back to Markdown

### PPTX
1. Install or use `pptxgenjs` to build a slide deck
2. Create slides: Title, Snapshot, Challenge, Solution, Results, Quote (if provided), CTA
3. Apply brand colors and fonts to slide masters
4. Save the file

### Markdown Fallback
If no PDF or PPTX tooling is available, generate a well-structured Markdown file with all sections. Inform the user they can convert it using pandoc or any Markdown-to-PDF tool.

### Output Filename
Save to the current working directory as:
```
./case-study-{customer-slug}-{YYYY-MM-DD}.{ext}
```
Where `customer-slug` is the lowercased, hyphenated customer name and `ext` is `pdf`, `pptx`, or `md`.

## Step 5: Output Summary

After generating the document, print a summary:

| Field | Value |
|---|---|
| File | Path to the generated file |
| Format | PDF / PPTX / Markdown |
| Sections | List of sections included |
| Metrics highlighted | List of key result callouts used |
| Brand config | Path used or "interactive" |
| Next steps | Suggest review, edits, or distribution |

## Error Handling

| Scenario | Action |
|---|---|
| Missing required input | Ask the user — do not guess or fabricate |
| Brand config not found | Prompt user, offer to save for next time |
| PDF tool not available | Try next tool in chain, then fall back to Markdown |
| PPTX generation fails | Fall back to Markdown, explain the issue |
| Logo file not found | Omit logo, warn the user |
| Output directory not writable | Ask user for an alternative path |
| Customer name contains special chars | Sanitize for filename, preserve original in content |
