---
name: sales-deck
description: "Generate a branded customer-facing sales deck tailored to a specific prospect or persona. Use this skill when: 'create sales deck', 'generate sales presentation', 'make a customer deck', 'build a demo deck for'. Also trigger for: 'sales presentation', 'customer pitch', 'product presentation', 'demo deck', 'sales slides'."
license: MIT
compatibility: Designed for Claude Code
---

# Sales Deck Generator

Generate a branded, prospect-tailored sales presentation in PPTX or PDF format.

## When to Use

- Customer demos and live product walkthroughs
- Sales meetings with new or existing prospects
- Product presentations for specific verticals or personas
- Follow-up decks after a discovery call
- Conference or event pitch decks customized per audience

## Step 1: Gather Inputs

Before generating anything, collect the following from the user.

### Required Inputs

| Input | Description |
|---|---|
| Product / company name | The name of the product or company the deck represents |
| Target prospect or persona | Who the deck is being built for (company name, role, or persona) |

### Optional Inputs

| Input | Description | Default |
|---|---|---|
| Prospect pain points | Specific challenges the prospect faces | Inferred from industry |
| Industry / vertical | The prospect's industry (SaaS, healthcare, fintech, etc.) | General |
| Deal stage | Discovery, demo, or negotiation | Demo |
| Features to highlight | Specific product features to emphasize | Top 3-5 features |
| Pricing to include | Plans, tiers, or custom pricing details | Omitted |
| Competitor being evaluated | Name of competitor prospect is also considering | None |
| Case studies to reference | Existing customer wins relevant to this prospect | Generic social proof |
| Demo screenshots / images | Paths to product screenshots or diagrams to embed | Placeholder boxes |
| Output format | PPTX or PDF | PPTX |

If the user does not provide optional inputs, proceed with sensible defaults. Do not block on missing optional fields.

## Step 2: Brand Config Discovery

Load brand configuration so the deck is visually consistent. Check these locations in order:

1. A path the user provides explicitly (e.g., "use brand config at ./config/brand.json")
2. `./brand-config.json` in the current working directory
3. `~/.claude/brand-config.json` in the user's home directory
4. If none found, ask the user for brand details

The brand config JSON schema:

```json
{
  "company_name": "Acme Corp",
  "logo_path": "./assets/logo.png",
  "primary_color": "#1A73E8",
  "secondary_color": "#174EA6",
  "accent_color": "#EA4335",
  "font": "Inter",
  "footer_text": "Confidential | Acme Corp 2025",
  "website": "https://acme.com"
}
```

If any required brand fields are missing, ask the user to provide them. After collecting brand info interactively, offer to save it to `~/.claude/brand-config.json` for future use.

## Step 3: Tailor the Narrative

Customize the deck content based on what the user provided.

**If prospect info is provided:**
- Rewrite pain points using language specific to their industry and role
- Use examples and metrics relevant to their vertical
- Reference their company by name on the title slide and throughout

**Adjust depth by deal stage:**

| Deal Stage | Focus | Depth |
|---|---|---|
| Discovery | Broad overview, problem framing, high-level value | Light on features, heavy on pain/vision |
| Demo | Feature walkthrough, how-it-works, product depth | Detailed features, screenshots, workflow |
| Negotiation | ROI, pricing, implementation, competitive edge | Heavy on value, timeline, next steps |

## Step 4: Build the Deck Structure

Generate the following slides in order. Each slide should have a clear purpose and layout.

| # | Slide | Layout | Content |
|---|---|---|---|
| 1 | Title | Title slide | Company name, logo, prospect name (if known), date |
| 2 | Agenda | Bullet list | Overview of what the deck covers |
| 3 | Their World | Two-column or bullet | Prospect's industry challenges and pain points |
| 4 | Cost of Inaction | Stat-focused | Quantified impact of not solving the problem |
| 5 | Our Approach | Title + body | High-level explanation of how the product solves it |
| 6 | Product Walkthrough | Feature cards | 3-5 key features with descriptions and screenshot placeholders |
| 7 | How It Works | Diagram / steps | Architecture, workflow, or step-by-step process |
| 8 | Social Proof | Logos + metrics | Customer logos, key metrics, mini case study |
| 9 | ROI / Value | Data-driven | Projected savings, efficiency gains, revenue impact |
| 10 | Pricing Overview | Table (if included) | Plans, what is included, pricing tiers |
| 11 | Implementation | Timeline | Onboarding process, timeline, support model |
| 12 | Competitive Edge | Comparison table | Why us vs. alternatives (positioned subtly, not a battlecard) |
| 13 | Next Steps | CTA | Clear call to action: pilot, trial, contract, follow-up call |
| 14 | Q&A / Contact | Contact info | Team contact details, website, social links |

Skip the Pricing Overview slide (slide 10) if the user did not provide pricing information. Adjust slide count as needed but preserve the narrative flow.

## Step 5: Generate the Deck

### Primary Method: pptxgenjs

Use the `pptxgenjs` npm package to generate a .pptx file.

1. Check if `pptxgenjs` is available; if not, install it: `npm install pptxgenjs`
2. Create a new presentation instance
3. Set slide dimensions to widescreen (16:9)
4. For each slide, apply the appropriate layout:
   - Title slides: centered text, large font, logo placement
   - Content slides: title bar at top, body content below
   - Two-column slides: split layout for comparisons
   - Data slides: tables, charts, or stat callouts
5. Apply brand config throughout:
   - Background color or white with accent header bars
   - Logo on every slide (top-right or bottom-left corner)
   - Font family from brand config
   - Footer text on every slide
   - Primary color for headings, secondary for subheadings, accent for CTAs
6. Embed images if paths are provided; otherwise use colored placeholder rectangles
7. Save to `./sales-deck-{prospect}-{date}.pptx`

### Alternative: HTML to PDF

If the user requests PDF output or pptxgenjs is unavailable:

1. Generate an HTML file with inline CSS using the brand config
2. Structure as slide-sized `<section>` elements (16:9 aspect ratio)
3. Use puppeteer to render HTML to PDF: `npm install puppeteer`
4. Apply print styles so each section is a separate page
5. Save to `./sales-deck-{prospect}-{date}.pdf`

### Fallback: Markdown

If no generation tools are available or the user requests markdown:

1. Output the full deck as a structured markdown document
2. Use `---` as slide separators
3. Include all content, speaker notes, and image placeholders
4. Save to `./sales-deck-{prospect}-{date}.md`

### File Naming

Format: `sales-deck-{prospect-slug}-{YYYY-MM-DD}.{ext}`
- Slugify the prospect name (lowercase, hyphens, no special characters)
- Use today's date
- Extension matches the output format

## Step 6: Output Summary

After generating the deck, provide the user with:

- File path and size of the generated deck
- Number of slides generated
- List of slides with titles
- Any slides that were skipped and why
- Suggestions for improvement (e.g., "add product screenshots to slide 6")
- Reminder to review and customize before sending to the prospect

## Error Handling

| Error | Action |
|---|---|
| pptxgenjs not installed | Attempt `npm install pptxgenjs`; fall back to HTML/PDF or markdown |
| puppeteer not installed | Attempt `npm install puppeteer`; fall back to markdown |
| Logo file not found | Warn user; proceed without logo; note in summary |
| Brand config missing fields | Prompt user for missing fields; use defaults for colors if user declines |
| Screenshot paths invalid | Use placeholder rectangles; note which images were missing |
| Output directory not writable | Try current directory; then try home directory; report if all fail |
| Prospect name not provided | Use "General" as prospect slug; note that personalization is limited |
