---
name: pitch-deck
description: "Generate a branded pitch deck for investors, partners, or customers. Use this skill when: 'create pitch deck', 'generate investor deck', 'make a pitch presentation', 'build a fundraising deck'. Also trigger for: 'investor presentation', 'partner deck', 'startup deck', 'series A deck'."
license: MIT
compatibility: Designed for Claude Code
---

# Skill: pitch-deck

Generate a professional, branded pitch deck (PPTX or PDF) for investors, partners, or customers.

## When to use

- User wants to create a pitch deck for fundraising
- User wants to generate an investor presentation
- User wants to build a partner or customer-facing deck
- User mentions Series A/B/C deck, fundraising deck, or startup pitch

## Step 1: Gather inputs

Ask the user for any missing required fields. Use sensible defaults where possible.

### Required fields

| Field | Example |
|---|---|
| Company name | Acme Corp |
| Problem statement | "SMBs waste 20 hrs/week on manual invoicing" |
| Solution | "AI-powered invoicing that auto-categorizes and sends" |
| Traction / key metrics | "$1.2M ARR, 300 customers, 15% MoM growth" |

### Optional fields

| Field | Default |
|---|---|
| Target audience | investor |
| Tagline / one-liner | Derived from problem + solution |
| Ask amount | — (e.g., "Raising $5M Series A") |
| Use of funds breakdown | — |
| Team info | — (names, roles, notable backgrounds) |
| Competitive landscape | — (competitors + differentiators) |
| Business model | — (pricing, revenue streams) |
| Market size (TAM/SAM/SOM) | — |
| Product screenshots / diagrams | — (file paths) |
| Customer logos / testimonials | — |
| Financial projections | — |
| Founding date | — |
| Website URL | — |

## Step 2: Brand Config Discovery

Check for a brand config file at these locations, in order:

1. Path explicitly provided by the user
2. `./brand-config.json` in the current working directory
3. `~/.claude/brand-config.json` global config
4. If none found, ask the user interactively

### Brand config format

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

### If no config file is found

Ask the user for:

| Field | Required | Default |
|---|---|---|
| Company name | Yes | — |
| Logo path | No | No logo |
| Primary color | No | `#1a73e8` |
| Secondary color | No | `#174ea6` |

After collecting brand info, offer to save it to `~/.claude/brand-config.json` for reuse across skills:

> "Would you like me to save this brand config to `~/.claude/brand-config.json` so it's available for future decks and documents?"

If the user agrees, write the JSON file with all collected brand fields.

## Step 3: Build the deck structure

Construct the deck using the standard pitch deck flow. Include only slides for which the user provided content; skip slides with no data (except Title, Problem, Solution, and Contact which are always included).

### Slide order

| # | Slide | Content |
|---|---|---|
| 1 | **Title** | Company name, tagline, logo, date |
| 2 | **Problem** | Problem statement — ideally 3 bullet points or a narrative with a key stat |
| 3 | **Solution** | What the product does and why it is uniquely positioned |
| 4 | **How It Works / Product** | Product walkthrough, screenshots, or architecture diagram (include images if paths provided) |
| 5 | **Market Opportunity** | TAM, SAM, SOM as a funnel or concentric circles concept; cite sources if given |
| 6 | **Business Model** | Revenue streams, pricing tiers, unit economics |
| 7 | **Traction / Metrics** | Key metrics as large numbers — ARR, customers, growth rate, retention |
| 8 | **Competitive Landscape** | 2x2 matrix or comparison table showing differentiation |
| 9 | **Team** | Key team members with name, role, and one-line background |
| 10 | **The Ask** | Funding amount, round type, use-of-funds breakdown (pie chart or bar) |
| 11 | **Contact / Thank You** | Company name, website, email, social links |

### Slide design guidelines

- Every slide gets the company logo (small, top-right or bottom-right corner)
- Title text uses primary color, body text uses dark gray (#333333)
- Accent color for highlights, callout boxes, and chart elements
- Footer on every slide: footer_text from brand config (or "Confidential") + slide number
- Keep text minimal — prefer large numbers, short bullets, and visuals
- Use consistent font throughout (from brand config or default to Inter/Helvetica)

## Step 4: Generate the deck

### Approach A: PPTX via pptxgenjs (default)

1. Check if `pptxgenjs` is available; if not, install it:
   ```bash
   npm list pptxgenjs 2>/dev/null || npm install pptxgenjs
   ```
2. Write a Node.js script that:
   - Imports `pptxgenjs`
   - Creates a new presentation with 16:9 aspect ratio
   - Sets the slide master with brand colors, logo, and footer
   - Iterates through the slide structure, creating each slide:
     - Title slide: centered company name (large, primary color), tagline below, logo centered above
     - Content slides: slide title (primary color, top-left), content area below
     - Metrics slide: use large formatted numbers with labels
     - Competitive slide: create a comparison table
     - Ask slide: create a simple breakdown table or chart for use of funds
     - Contact slide: centered company name, website, email
   - Saves to `./pitch-deck-<company-name-slug>-<date>.pptx`
3. Run the script:
   ```bash
   node generate-pitch-deck.js
   ```
4. Clean up the temporary script after successful generation

### Approach B: HTML slides to PDF (if user requests PDF)

1. Generate an HTML file with one `<section>` per slide
2. Apply brand CSS: colors, fonts, logo placement
3. Each section is styled as a 16:9 slide (1280x720px)
4. Convert to PDF using one of these tools (try in order):
   - `npx puppeteer` — headless Chrome, print each section as a page
   - `wkhtmltopdf` — if installed on the system
   - Fall back to saving as HTML and instruct the user to print to PDF

### Approach C: Markdown slides (fallback)

If no generation tools are available, produce a Marp-compatible Markdown file with `---` slide separators. Save to `./pitch-deck-<company-name-slug>-<date>.md` and tell the user:

> "Generated Markdown slides. Run `npx @marp-team/marp-cli deck.md --pdf` to convert to PDF."

## Step 5: Output summary

After generation, display a summary:

```
Pitch Deck Generated
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Company:    Acme Corp
Audience:   Investor (Series A)
Slides:     11
Format:     PPTX
File:       ./pitch-deck-acme-corp-2026-03-23.pptx
Brand:      brand-config.json applied
```

List all slides included. If any were skipped due to missing data, note them with a tip to strengthen the deck.

## Error handling

| Issue | What to do |
|---|---|
| Missing required field | Ask the user before proceeding — do not generate with placeholders |
| `pptxgenjs` install fails | Fall back to HTML/PDF approach, then Markdown |
| No PDF tool available | Save as HTML, instruct user to install puppeteer or print to PDF |
| Logo file not found | Generate without logo, warn user with the path that was tried |
| Image/screenshot not found | Skip the image, add a placeholder box, warn user |
| Brand config JSON malformed | Warn user, ask for manual brand input |
| Output directory not writable | Try current directory, then `~/Downloads/`, then `/tmp/` |
| Very large deck (>20 slides) | Warn that investor decks should be 10-15 slides, offer to trim |
