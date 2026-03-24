---
name: quarterly-review
description: Generate a branded QBR (Quarterly Business Review) deck as PPTX or PDF. Triggers on phrases like "create QBR", "quarterly business review", "generate QBR deck", "Q1 review deck", "sales quarterly review", "quarterly review presentation".
license: MIT
compatibility: Designed for Claude Code
---

# /quarterly-review

Generate a branded Quarterly Business Review (QBR) deck with pipeline performance, wins, losses, metrics dashboard, and next quarter planning. Output as PPTX (pptxgenjs), HTML→PDF (puppeteer), or Markdown fallback.

## Step 1 — Gather Inputs

Ask the user for the following. Collect all required fields before proceeding.

**Required:**
- Quarter and year (e.g., Q1 2026)
- Pipeline data for the quarter:
  - Deals closed won (company names, deal sizes, or total count + revenue)
  - Pipeline value at quarter start and end
  - Deals lost (count and/or list)
- Targets: revenue goal, deal count goal

**Optional (ask, don't block on):**
- Rep-level breakdown (rep name → deals closed, pipeline)
- Prior quarter comparison data (for trend slides)
- Top wins highlights (3-5 deals with notes on why they closed)
- Top losses highlights (with loss reason codes: price / competition / timing / no decision / lost champion)
- Product feedback themes from customer conversations
- Next quarter goals (revenue target, key accounts to close, strategic initiatives)
- Team shoutouts (reps or individuals to recognize)
- Presenter name and title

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
| Footer text | No | `Confidential — {company_name}` |

After collecting, offer to save to `~/.claude/brand-config.json`. Always ask permission before writing.

Apply brand assets: logo on cover and every slide header; primary color for headings and chart fills; secondary for subheadings; accent for highlights and badges; footer text on every slide.

## Step 3 — Structure the QBR Deck

Build slides in this order:

### Slide 1 — Cover
- Title: "[Quarter] Business Review — [Company name]"
- Date, presenter name and title (if provided)
- Company logo

### Slide 2 — Executive Summary
One-slide snapshot of the quarter:
- Revenue: $[actual] vs $[target] ([+/- %] vs goal)
- Deals closed won: [count] vs [target]
- Pipeline value: [end of quarter pipeline]
- Key wins: 2-3 bullet points (biggest deal names or themes)
- If prior quarter data: vs Q[n-1] comparison

### Slide 3 — Pipeline Health
- Table: deals by stage at quarter end (stage → deal count → total value → weighted value)
- Weighted forecast: sum of (value × probability per stage)
- Use standard stage probabilities if not provided: Prospecting 10%, Qualification 20%, Demo 40%, Proposal 60%, Negotiation 80%, Contract Sent 90%
- Pipeline coverage ratio: pipeline value / quota target

### Slide 4 — Wins This Quarter
- Table or cards for top 3-5 closed won deals:
  - Company name, deal size, segment (SMB/MM/Enterprise), close date, key reason won
- "Win themes" summary (2-3 bullets on common patterns: which ICP, which pain point, which product feature drove the wins)

### Slide 5 — Losses This Quarter
- Table for top losses:
  - Company name, deal size, loss reason code (price / competition / timing / no decision / lost champion)
- Loss reason breakdown (if multiple losses): small bar or table showing distribution
- 1-2 bullets on what to do differently

### Slide 6 — Metrics Dashboard
Present as a table with vs-prior-quarter comparison (if data available):
| Metric | This Quarter | Prior Quarter | Change |
|---|---|---|---|
| Win rate | X% | Y% | ±Z% |
| Avg deal size | $X | $Y | ±Z% |
| Avg sales cycle (days) | X | Y | ±Z |
| Deals created | X | Y | ±Z |
| Quota attainment | X% | Y% | ±Z% |

### Slide 7 — Product Feedback
- Themes from lost deals and customer conversations (if provided by user)
- Format: theme name → frequency → example quote or note
- "Top feature requests" list (if available)
- If no product feedback provided: generate a placeholder with instructions to fill in

### Slide 8 — Next Quarter Plan
- Revenue target and deal count goal
- Key accounts to close (if provided)
- Strategic initiatives (e.g., new market segment, new product launch, new channel)
- Focus areas for the team

### Slide 9 — Rep Leaderboard (optional)
- Include only if rep-level data was provided
- Table: rep name → deals closed → revenue → attainment %
- Sort by revenue descending

### Slide 10 — Team Shoutouts (optional)
- Include only if user provided shoutout names
- Simple slide: names + brief note on recognition

## Step 4 — Generate Output

### Primary: PPTX via pptxgenjs

Install if needed:
```bash
npm install pptxgenjs
```

Build PPTX with brand colors applied per slide. Quarter slug = quarter and year lowercased with hyphen (e.g., "q1-2026").

```bash
node -e "
const pptx = require('pptxgenjs');
// Build slides programmatically
// Save to ./qbr-{quarter-slug}-$(date +%Y-%m-%d).pptx
"
```

### Secondary Fallback: HTML → PDF via puppeteer

Build an HTML presentation with one section per slide. Use inline CSS with brand colors.

```bash
node -e "
const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(require('fs').readFileSync('/tmp/qbr.html', 'utf8'));
  await page.pdf({ path: './qbr-{quarter-slug}-$(date +%Y-%m-%d).pdf', format: 'A4', landscape: true, printBackground: true });
  await browser.close();
})();
"
```

### Final Fallback: Markdown

Generate the full QBR as a structured Markdown document with tables. Save to `./qbr-{quarter-slug}-{date}.md`.

## Step 5 — Save and Confirm

Save the output to:
- PPTX: `./qbr-{quarter-slug}-{date}.pptx`
- PDF fallback: `./qbr-{quarter-slug}-{date}.pdf`
- Markdown fallback: `./qbr-{quarter-slug}-{date}.md`

Quarter slug = e.g., `q1-2026` (lowercase, hyphenated).

Confirm to the user:
- File path, format, and number of slides
- Quarter and revenue vs target summary
- Any sections omitted (rep breakdown, shoutouts) and why
- Remind: fill in product feedback slide and team shoutouts if left as placeholders

## Error Handling

| Error | Action |
|---|---|
| Quarter not specified | Ask: "Which quarter and year is this review for? (e.g., Q1 2026)" |
| No pipeline data | Ask for at minimum: deals closed won count and revenue |
| No targets provided | Proceed without attainment calculation; note "Target not provided" on exec summary |
| pptxgenjs not found | Offer npm install or fall back to puppeteer/Markdown |
| puppeteer not found | Fall back to Markdown |
| Logo file not found | Skip logo, note in output |
| Rep data incomplete | Include only reps with complete data; note omissions |
