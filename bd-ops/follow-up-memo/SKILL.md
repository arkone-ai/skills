---
name: follow-up-memo
description: Generate a branded post-meeting follow-up memo (PDF or Markdown). Triggers on phrases like "follow-up memo", "meeting follow-up", "post-meeting summary", "send meeting notes", "recap memo", "meeting follow up doc".
license: MIT
compatibility: Designed for Claude Code
---

# /follow-up-memo

Generate a branded post-meeting follow-up memo with attendees, discussion highlights, decisions, action items table, and next steps — output as PDF (via puppeteer) or Markdown fallback. Optionally send to attendees via email.

## Step 1 — Gather Inputs

Ask the user for the following. Collect all required fields before proceeding.

**Required:**
- Meeting notes (free text or structured — paste raw notes, bullet points, or a transcript excerpt)
- Attendees list (at minimum: name + company for each person)
- Date of meeting

**Optional (ask, don't block on):**
- Agreed actions (if not clearly in the notes — list of action → owner → due date)
- Next meeting date and agenda
- Open questions or parked items (items deferred for next time)
- Attachments or resources mentioned in the meeting
- Tone: formal / friendly (default: professional/friendly)
- Meeting title or subject (if not obvious from notes)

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
| Footer text | No | `{company_name}` |

After collecting, offer to save to `~/.claude/brand-config.json`. Always ask permission before writing.

Apply brand: logo in header; primary color for headings and table headers; footer text on every page.

## Step 3 — Structure the Memo

Parse the meeting notes and build the memo with these sections in order:

### Header
- Meeting title (infer from notes or attendees if not provided — e.g., "Discovery Call — Acme Corp × Your Company")
- Date of meeting
- Prepared by: your company name
- Company logo (if available)

### Attendees Table
| Name | Company | Role |
|---|---|---|
| [name] | [company] | [role if known] |

### Executive Summary
2-3 sentences covering: what the meeting was about, the key outcome or decision, and what happens next. This should be scannable for someone who didn't attend.

### Discussion Highlights
Bullet points organized by topic. Infer topics from the meeting notes. Each topic is a bold subheader followed by 2-4 bullet points of key points discussed.

Example:
- **Pricing discussion**: They asked about volume discounts. Current pricing is $X/seat/month. We agreed to send a custom proposal by end of week.
- **Technical requirements**: Their team runs on Azure. Integration with their SSO is required before go-live.

### Decisions Made
Numbered list of clear decisions reached in the meeting. Only include things that were actually decided (not still under discussion).

### Action Items
This is the most important section. Format as a table — keep it scannable:

| # | Action | Owner | Due Date | Priority |
|---|---|---|---|---|
| 1 | Send custom pricing proposal | [Your name] | [date] | High |
| 2 | Share Azure integration docs | [Your name] | [date] | Medium |
| 3 | Review proposal and respond | [Their name] | [date] | High |

Rules:
- One owner per action (no "we" — assign to a person or company)
- Specific due dates (infer from "end of week", "Thursday", etc. relative to meeting date)
- Priority: High / Medium / Low based on urgency and blocking nature

### Open Questions / Parking Lot
Items that came up but weren't resolved — to revisit at next meeting. Bullet list.
If none: omit this section.

### Next Steps
- Next meeting: [date, time, who] if scheduled
- Agenda for next meeting (if known)
- If no next meeting scheduled: note "Next meeting TBD — [your name] to send availability"

### Closing Line
A brief, warm closing line. Example:
> "Thanks again for your time today — we're excited about the opportunity to work together. Please reach out if you have any questions before our next call."

Adjust tone based on formal/friendly setting.

## Step 4 — Email Config Discovery (optional send)

After generating the memo, ask: "Would you like to send this memo to the attendees?"

If yes, check for email config in this order:
1. `SENDGRID_API_KEY` env var → SendGrid
2. `RESEND_API_KEY` env var → Resend
3. `AWS_ACCESS_KEY_ID` + `AWS_SECRET_ACCESS_KEY` + `AWS_SES_REGION` → AWS SES
4. `~/.claude/email-config.json`
5. Ask the user for provider + API key

Email format:
- Subject: "Follow-up: [meeting title] — [date]"
- Body: brief intro (1-2 sentences) + link to or inline of the memo
- Attach the PDF if generated; otherwise paste the Markdown inline
- BCC the sender

## Step 5 — Generate Output

### Primary: HTML → PDF via puppeteer

Build HTML with inline CSS using brand colors and font. Generate PDF:

```bash
node -e "
const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(require('fs').readFileSync('/tmp/follow-up-memo.html', 'utf8'));
  await page.pdf({ path: './follow-up-memo-{meeting-slug}-$(date +%Y-%m-%d).pdf', format: 'A4', printBackground: true, margin: { top: '20mm', bottom: '20mm', left: '20mm', right: '20mm' } });
  await browser.close();
})();
"
```

Meeting slug = meeting title lowercased, spaces → hyphens, special chars removed (e.g., `discovery-call-acme`).

### Secondary fallback: DOCX via `docx` npm package

```bash
npm install docx
```

### Final fallback: Markdown

Save to `./follow-up-memo-{meeting-slug}-{date}.md`

## Step 6 — Save and Confirm

Save to:
- PDF: `./follow-up-memo-{meeting-slug}-{date}.pdf`
- DOCX fallback: `./follow-up-memo-{meeting-slug}-{date}.docx`
- Markdown fallback: `./follow-up-memo-{meeting-slug}-{date}.md`

Confirm to the user:
- File path and format
- Number of action items extracted (and who owns them)
- Whether the memo was sent via email (and to which addresses)
- Remind: review action items and due dates before sending

## Error Handling

| Error | Action |
|---|---|
| No meeting notes provided | Ask: "Please paste your meeting notes — bullet points, free text, or a transcript excerpt all work." |
| No attendees provided | Ask for at least the company name of the other party |
| Action items unclear from notes | Ask: "Can you list the agreed actions? Format: action — owner — due date" |
| Relative dates unresolvable | Ask user to confirm meeting date so relative dates can be calculated |
| puppeteer not found | Offer to install or fall back to DOCX/Markdown |
| Logo file not found | Skip logo, note in output |
| Email send fails | Save memo locally; provide copyable email draft for manual send |
