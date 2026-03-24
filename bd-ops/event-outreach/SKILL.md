---
name: event-outreach
description: Generate personalized email sequences for event attendees (pre-event, post-event, or speaker follow-up). Triggers on phrases like "event outreach", "conference emails", "pre-event emails", "post-event follow-up", "email attendees", "speaker follow-up email", "booth follow-up".
license: MIT
compatibility: Designed for Claude Code
---

# /event-outreach

Generate personalized email sequences for a list of event targets — pre-event meeting requests, post-event follow-ups, or speaker follow-up emails. Batch generate all emails for review before sending.

## Step 1 — Gather Inputs

Ask the user for the following before proceeding.

**Required:**
- Event name
- Target list: paste CSV or bullet list with at minimum — name, company, email (role is helpful)
- Outreach type: `pre-event` / `post-event` / `speaker-followup`

**Optional (ask, don't block on):**
- Your booth location or number (used in pre-event)
- Your speaking session: title, date/time, room (if you're speaking — used in pre-event)
- Shared connection at the event (mutual contact to reference)
- Specific topic to reference per person (e.g., notes from a conversation)
- Your meeting link (for scheduling a call at the event)
- Post-event: any specific moment or session reference to personalize further

## Step 2 — Email Config Discovery (for sending)

Check for email config in this order:
1. `SENDGRID_API_KEY` env var → SendGrid
2. `RESEND_API_KEY` env var → Resend
3. `AWS_ACCESS_KEY_ID` + `AWS_SECRET_ACCESS_KEY` + `AWS_SES_REGION` → AWS SES
4. `~/.claude/email-config.json`
5. Ask the user — only if they want to send (not just generate)

Email config format:
```json
{
  "provider": "sendgrid",
  "api_key": "SG.xxxx",
  "from_email": "you@company.com",
  "from_name": "Your Name"
}
```

If user only wants to generate and review emails (not send yet), skip config discovery entirely.

## Step 3 — Generate Emails by Type

Apply these rules to ALL emails regardless of type:
- Under 100 words per email body
- Plain text (no HTML styling in the body text)
- No generic event name drops without personalization
- One CTA only
- Include opt-out line: "If this isn't relevant, no worries — just reply and I'll remove you."
- Personalize subject line with their name or company

### Pre-Event Outreach (sent 1-2 weeks before event)

Goal: request a meeting or coffee at the event.

Subject line formula: `{Their company} × {Your company} at {Event name}?`

Email structure (under 80 words):
1. Opening: connect their company/role to the event context. Don't say "I came across your profile." Say something specific about their company or work.
2. Value hook: one sentence on what you do and why it's relevant to their role (tailor to their title/company)
3. Meeting ask: "Would you have 15-20 minutes for a coffee/meeting at {event}?" — if you're speaking, mention the session
4. CTA: Booth number + proposed time, or a link to book a slot

Personalization per recipient:
- Reference their company type or role in the value hook
- If they're a speaker: acknowledge their talk topic

### Post-Event Outreach (sent 1-3 days after event)

Goal: follow up on the connection, move toward a next step.

Subject line formula: `Great meeting you at {Event name}, {first_name}`

Email structure (under 100 words):
1. Opening: reference something specific — a conversation topic, a session they attended, or if unknown, a genuine observation about the event
2. Resource or value add: share one relevant resource (blog post, case study, one-pager) OR one insight relevant to their situation
3. CTA: Propose a 20-minute follow-up call — include a booking link or "reply with your availability"
4. Opt-out line

### Speaker Follow-Up (sent within 48 hours of their talk)

Goal: connect after their presentation, build a relationship.

Subject line formula: `Re: your talk at {Event name} — {talk_topic_or_general}`

Email structure (under 90 words):
1. Opening: reference a specific point from their talk — something concrete. Never vague like "great talk!"
2. One genuine insight or question: what resonated and why, or a relevant follow-up question
3. Bridge to your work: 1 sentence connecting their talk topic to something relevant about your company or product (keep this natural, not a pitch)
4. Low-commitment CTA: "Would love to continue the conversation — are you open to a 20-minute call?"
5. Opt-out line

## Step 4 — Batch Review Table

After generating all emails, present them as a review table before sending:

```
## Email Review — {Event Name} {Outreach Type}

| # | Name | Company | Subject | Preview (first 15 words) | Action |
|---|---|---|---|---|---|
| 1 | Jane Smith | Acme Corp | Acme × YourCo at SaaStr? | Hi Jane, I noticed Acme recently expanded... | Send / Edit / Skip |
| 2 | ... | | | | |

Send all? (yes / review each / skip all)
```

Wait for the user's response before sending.

## Step 5 — Send or Save

**If user says "send all":** Send all approved emails via email API. Require a single confirmation: "Send {N} emails to {names}? (yes/no)"

**If user says "review each":** Show each email in full, ask "Send this one? (yes/skip/edit)"

**If user says "skip all" or no email config:** Save all emails to `./event-outreach-{event-slug}-{date}.md` as a copyable table with subject + full body per recipient.

**Sending via API:**

SendGrid: `POST https://api.sendgrid.com/v3/mail/send` with `Authorization: Bearer {api_key}`
Resend: `POST https://api.resend.com/emails` with `Authorization: Bearer {api_key}`
AWS SES: `aws ses send-email --from {from} --to {to} --subject {subject} --text {body}`

## Step 6 — Save and Confirm

Always save to `./event-outreach-{event-slug}-{date}.md` regardless of send status:
- Full list of recipients
- Subject line and full email body per person
- Status: sent / pending / skipped

Confirm to the user:
- Total emails generated
- Emails sent (count) if applicable
- File saved at path

## Error Handling

| Error | Action |
|---|---|
| No target list provided | Ask: "Please provide a list of targets — name, company, and email for each." |
| Target list missing emails | Generate emails for all; note which entries are missing email addresses |
| Outreach type not specified | Ask: "Is this pre-event, post-event, or speaker follow-up outreach?" |
| No personalization data | Generate with company/role personalization only; flag "limited personalization" |
| Email send fails for one | Note failure, continue with rest, list failed sends at end |
| Email API not configured | Generate only; display as table for manual send |
