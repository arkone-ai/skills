---
name: event-collateral
description: Generate a set of branded event collateral materials (booth handout, talk track card, post-event email template). Triggers on phrases like "event collateral", "booth materials", "conference handout", "event leave-behind", "trade show materials", "event kit", "booth handout".
license: MIT
compatibility: Designed for Claude Code
---

# /event-collateral

Generate three branded event collateral materials in one run: a booth leave-behind PDF, a talk track card for staff, and a post-event follow-up email template — all tailored to the specific event.

## Step 1 — Gather Inputs

Ask the user for the following before proceeding.

**Required:**
- Event name
- Event date and location
- Your company name and product/service (what you sell and to whom)

**Optional (ask, don't block on):**
- Booth location or number (e.g., "Booth 412", "Hall B")
- Speaking session details: title, time, room (if you're speaking)
- Target audience at this specific event (e.g., "mostly enterprise IT buyers", "startup founders")
- Key messages for this event (top 3 value props to emphasize)
- Promotional offer: discount code, free trial, event-exclusive deal
- QR code destination URL (for booth handout)
- Contact info to print on handout (name, email, phone, website)
- Company logo path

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

If no config exists, ask for: company name (required), logo path, primary color (#1a73e8 default), website.
After collecting, offer to save to `~/.claude/brand-config.json`.

Apply brand: logo, primary color for headings and CTA buttons, footer text on every page.

## Step 3 — Generate All Three Materials

Create an output directory: `./event-collateral-{event-slug}-{date}/`

Event slug = event name lowercased, spaces → hyphens (e.g., `saastr-annual-2026`).

### Material 1 — Booth Handout / Leave-Behind (1-page PDF)

Content sections:
1. **Header**: Company logo (top-left) + event name (top-right)
2. **Headline**: Company tagline or strongest value prop (large, primary color)
3. **Value propositions**: 3-5 bullet points — what you do and why it matters. Keep each to 1 line. Tailor to event audience if provided.
4. **Social proof / key metric**: One compelling stat or case study snippet (e.g., "Customers see 40% faster close rates" or "Trusted by 500+ revenue teams"). If none provided, use a strong general claim.
5. **QR code placeholder**: Print `[QR → {url}]` if URL provided. If no URL: print company website.
6. **Promotional offer**: If provided, include a highlighted box (e.g., "Show this card for 30% off your first 3 months")
7. **Contact info**: Name, email, website. Add event booth location if provided.
8. **Footer**: Company name, website, footer text.

### Material 2 — Talk Track Card (1-page PDF)

Content sections:
1. **Header**: "Talk Track — [Event Name]" + company name
2. **30-second elevator pitch**: A tight, spoken-word pitch for booth staff. Start with the problem, state the solution, one proof point, one CTA. Under 75 words. Adapt to audience type if provided.
3. **5 common questions + recommended answers**: Generate based on product/service type. Examples:
   - "What does your product do?" → [concise answer]
   - "Who are your customers?" → [ICP answer]
   - "How is this different from [common alternative]?" → [differentiation answer]
   - "What does it cost?" → [pricing framing answer or "let's set up a call"]
   - "Can you do X?" → [honest answer or "great question, let's explore that"]
4. **Key differentiators**: 3-4 bullet points that distinguish you from common alternatives. Short, punchy.
5. **CTA by conversation type**:
   | Conversation type | CTA |
   |---|---|
   | Potential customer | "Let's set up a 20-minute demo — I'll send a link." |
   | Investor | "We're raising [round]. Happy to share our deck — what's the best email?" |
   | Partner | "We'd love to explore integration — can I connect you with our partnerships team?" |
   | Press | "I can share our press kit — what's your deadline?" |
6. **Footer**: Booth number + contact info.

### Material 3 — Post-Event Follow-Up Email Template (Markdown)

A personalized email template to send 1-3 days after the event to people scanned or met at the booth.

```
Subject: Great meeting you at [Event Name] — [Your company]

Hi {name},

It was great connecting with you at [Event Name] [yesterday / last week]! I enjoyed our conversation about {their_area_of_interest_or_their_company}.

[One value prop sentence tailored to what was discussed — use {context} placeholder if unknown]

I'd love to show you how [product/company] can help [specific outcome relevant to their role]. Would you be open to a 20-minute call this week?

[CTA: Book a time] → [link or "reply to this email"]

[Promotional offer if applicable]

[Your name]
[Title]
[Company]
[Phone / website]
```

Notes on the template:
- Personalization placeholders: `{name}`, `{their_company}`, `{their_area_of_interest}`
- Keep total email under 120 words
- Single CTA only
- Include opt-out line: "If this isn't relevant for you, no worries — just reply and I'll remove you from my list."

## Step 4 — Generate PDFs

For Materials 1 and 2, build HTML with inline CSS and generate PDFs via puppeteer:

```bash
node -e "
const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  // Material 1
  await page.setContent(require('fs').readFileSync('/tmp/booth-handout.html', 'utf8'));
  await page.pdf({ path: './event-collateral-{slug}-{date}/booth-handout.pdf', format: 'A4', printBackground: true });
  // Material 2
  await page.setContent(require('fs').readFileSync('/tmp/talk-track.html', 'utf8'));
  await page.pdf({ path: './event-collateral-{slug}-{date}/talk-track.pdf', format: 'A4', printBackground: true });
  await browser.close();
})();
"
```

Material 3 (email template) is saved as Markdown only: `post-event-email.md`

**Fallback:** If puppeteer is unavailable, save all three as Markdown files in the output directory.

## Step 5 — Save and Confirm

Save all files to `./event-collateral-{event-slug}-{date}/`:
- `booth-handout.pdf` (or `.md` fallback)
- `talk-track.pdf` (or `.md` fallback)
- `post-event-email.md`

Confirm to the user:
- Output directory path
- Three files created (with formats)
- Any sections that used defaults (e.g., no QR URL, no speaking session)
- Remind: print booth-handout on glossy paper; print talk-track as a laminated card for staff

## Error Handling

| Error | Action |
|---|---|
| No key messages provided | Generate 3 value props from the product description; flag for user review |
| No QR URL | Use company website; note this in output |
| No audience info | Generate generic messaging; note that tailoring to event audience is recommended |
| puppeteer not found | Save all three as Markdown in the output directory |
| Logo file not found | Generate without logo; note in output |
| Event slug collision (directory already exists) | Append a counter suffix (e.g., `-2`) |
