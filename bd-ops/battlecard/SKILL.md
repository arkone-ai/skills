---
name: battlecard
description: "Generate an internal competitive battlecard for your sales team. Use this skill when: 'create battlecard', 'competitive battlecard', 'competitor comparison', 'sales battlecard for'. Also trigger for: 'compete sheet', 'competitive intel', 'how to sell against', 'competitor cheat sheet', 'win against competitor'."
license: MIT
compatibility: Designed for Claude Code
---

# Battlecard Generator

Generate an internal competitive battlecard (PDF) for sales teams to use when selling against a specific competitor.

## When to Use

Use this skill when a sales team needs a reference document for how to position against a specific competitor. Battlecards are dense, scannable cheat sheets — not polished marketing docs. They should be honest, practical, and immediately useful in a live deal.

## Step 1: Gather Inputs

Ask the user for the following information before proceeding.

**Required:**
- Competitor name
- Your product / company name

**Optional (ask for these, use what is provided):**
- Your product features list
- Competitor product URL
- Specific deal context (e.g., "enterprise deal, they're evaluating both of us")
- Your pricing model and tiers
- Competitor pricing (if known)
- Past win/loss stories against this competitor
- Target persona (technical buyer, business buyer, executive)

If the user skips optional fields, proceed with what you have and fill gaps via research.

## Step 2: Research the Competitor

Use `WebSearch` and `WebFetch` to gather competitive intelligence. Cover each of these areas:

| Area | What to look for |
|---|---|
| Overview | What they do, positioning statement, target market |
| Pricing | Pricing page, G2 pricing data, Capterra listings |
| Features | Key capabilities, integrations, platform support |
| Strengths | Positive reviews, analyst mentions, awards |
| Weaknesses | Negative reviews, feature gaps, common complaints |
| Recent news | Funding rounds, product launches, outages, leadership changes |
| Customers | Case studies, logo walls on their website, press releases |

Search queries to run:
- `"{competitor}" pricing plans`
- `"{competitor}" vs alternatives {current year}`
- `"{competitor}" reviews G2 Capterra`
- `"{competitor}" complaints OR issues OR problems`
- `"{competitor}" funding OR news {current year}`
- `"{competitor}" customers OR case studies`

Fetch the competitor's homepage and pricing page directly when URLs are available.

## Step 3: Brand Config Discovery

Look for brand configuration in this order:

1. Check if the user provided brand config as part of the prompt
2. Check `./brand-config.json` in the current working directory
3. Check `~/.claude/brand-config.json`
4. Ask the user

Expected config fields:

| Field | Example | Required |
|---|---|---|
| `company_name` | "Acme Corp" | Yes |
| `logo_path` | "./logo.png" | No |
| `primary_color` | "#1a73e8" | Yes |
| `secondary_color` | "#34a853" | Yes |
| `font` | "Inter, sans-serif" | No |

If no config is found, ask the user for at least `company_name`, `primary_color`, and `secondary_color`. Offer to save the config to `~/.claude/brand-config.json` for future use.

## Step 4: Structure the Battlecard

Build the battlecard with the following sections in order:

### Header
"INTERNAL ONLY — Battlecard vs {Competitor}" with the current date.

### Quick Overview
Summarize the competitor in 2-3 sentences. What they do, who they target, how they position themselves.

### Feature Comparison Table
Side-by-side comparison of your product vs the competitor. Use this format:
- Present as an HTML table with clear columns
- Use icons: checkmark for supported, X for not supported, warning for partial/limited
- Group features by category (core, integrations, security, support, etc.)

### Where We Win
List 3-5 specific scenarios where your product has a clear advantage. Be concrete — "We win when the buyer needs X because we do Y and they don't" not vague claims.

### Where They Win
List 2-3 scenarios where the competitor has a genuine advantage. Be honest here — sales reps lose credibility if the battlecard pretends the competitor has zero strengths. Pair each with a mitigation or reframe.

### Landmines to Set
Questions to ask prospects early in the sales cycle that highlight competitor weaknesses. Frame as discovery questions, not attacks. Example: "How important is X to your team?" when you know the competitor lacks X.

### Objection Handling
Table of common objections when competing against this competitor with suggested responses:

| Objection | Response |
|---|---|
| "They're cheaper" | Acknowledge, then reframe on TCO / value |
| "They have feature X" | Bridge to your differentiator |

Include 4-6 objection/response pairs.

### Talk Tracks
Provide 2-3 positioning statements tailored to different personas:
- **Technical buyer**: Focus on architecture, integrations, developer experience
- **Business buyer**: Focus on ROI, time-to-value, operational efficiency
- **Executive sponsor**: Focus on strategic alignment, risk, vendor viability

Each talk track should be 3-4 sentences max — something a rep can memorize.

### Win Stories
Include 2-3 brief examples of deals won against this competitor. Use the format: situation, what the competitor offered, why the customer chose you, outcome. If the user provided win/loss stories, use those. Otherwise, construct plausible anonymized examples based on your research.

### Trap Questions
Questions the competitor's sales reps might ask prospects that make your product look bad. For each, provide: the question, why they ask it, and how to handle it if a prospect brings it up.

### Key Differentiators
A 3-5 bullet summary of your top reasons to win. This is the "if you remember nothing else" section.

### Footer
"Confidential — Internal use only — Last updated {date}"

## Step 5: Generate as PDF

Use Puppeteer to convert the battlecard to PDF:

1. Build the full battlecard as an HTML string with inline CSS
2. Use brand colors for headers and accents but keep the layout dense and scannable
3. Use a readable font size (11-12px body, 14-16px headers)
4. Tables should have alternating row colors for scannability
5. Launch Puppeteer, create a page, set the HTML content
6. Generate PDF with `format: 'A4'`, `printBackground: true`
7. Save to `./battlecard-vs-{competitor-slug}-{YYYY-MM-DD}.pdf`
8. Close the browser

If Puppeteer is not installed, inform the user and offer to install it via `npx puppeteer`.

## Step 6: Output Summary

After generating the PDF, output:
- Confirmation with the file path
- A brief text summary of key differentiators (3-5 bullets)
- Any gaps where more information would improve the battlecard
- Suggestion to review and update quarterly

## Error Handling

| Error | Action |
|---|---|
| Puppeteer not available | Suggest `npx puppeteer` install, offer HTML-only fallback |
| Competitor not found in search | Ask user for competitor URL, proceed with manual info |
| Brand config missing | Use sensible defaults (blue/gray), continue generation |
| Insufficient product info | Generate with available data, flag gaps in summary |
| PDF generation fails | Save HTML file as fallback, report the error |

## Important Notes

- Mark every battlecard as **INTERNAL / CONFIDENTIAL** — battlecards should never be shared externally
- Be honest about competitor strengths — reps who get caught exaggerating lose deals
- Keep content dense and scannable — this is a reference doc used mid-call, not a whitepaper
- Date every battlecard — competitive intel goes stale fast
- Suggest the user review and refresh battlecards at least quarterly
