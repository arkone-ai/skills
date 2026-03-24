---
name: schedule-meeting
description: Draft a meeting request and optionally book it on the calendar. Triggers on phrases like "schedule a meeting", "book a demo", "send a meeting invite", "set up a discovery call", "schedule QBR", "meeting request email", "book a call with".
license: MIT
compatibility: Designed for Claude Code
---

# /schedule-meeting

Draft a professional meeting invite with subject, agenda, and availability slots — optionally book via cal.com, Google Calendar, or Outlook — and generate a confirmation email to send to the prospect.

## Step 1 — Gather Inputs

Ask the user for the following before proceeding.

**Required:**
- Prospect name + email + company
- Meeting purpose: `discovery` / `demo` / `follow-up` / `qbr` / `intro` / `other`

**Optional (ask, don't block on):**
- Preferred duration (default: 30 minutes)
- 3 proposed time slots (if user wants to propose specific times)
- Prospect's timezone (to show times correctly)
- Agenda items (3-5 bullet points — or generate from meeting purpose)
- Prep materials to include in invite (links, docs)
- Your meeting/video link (Zoom/Meet/Teams URL)

## Step 2 — Calendar Config Discovery

Check for existing calendar configuration in this order:

1. **Environment variables** (check in order):
   - `CALCOM_API_KEY` → provider is cal.com
   - `GOOGLE_CALENDAR_CREDENTIALS` (path to credentials JSON) → Google Calendar
   - `OUTLOOK_CLIENT_ID` + `OUTLOOK_CLIENT_SECRET` + `OUTLOOK_TENANT_ID` → Microsoft Outlook
2. **Global config** — `~/.claude/calendar-config.json`
3. **Ask the user** — only if they want to actually book (not just generate the invite draft)

Calendar config format:
```json
{
  "provider": "calcom",
  "api_key": "cal_xxxx",
  "default_duration_minutes": 30,
  "timezone": "America/New_York",
  "booking_link": "https://cal.com/yourname"
}
```

Supported providers: `calcom`, `google`, `outlook`

If no calendar configured: output the invite as a copyable block for the user to paste into their calendar app.

After collecting config, offer to save to `~/.claude/calendar-config.json`. Always ask permission before writing.

## Step 3 — Generate Meeting Invite Content

### Subject Line
Format: `{Your company} <> {Their company} — {Meeting type capitalized}`

Examples:
- `Acme <> TechCorp — Discovery Call`
- `Acme <> GlobalBank — Product Demo`
- `Acme <> RetailCo — Quarterly Business Review`

### Agenda
Generate agenda based on meeting purpose if not provided:

| Meeting type | Default agenda |
|---|---|
| discovery | 1. Introductions (5 min), 2. Your current situation and challenges (10 min), 3. How we help — overview (10 min), 4. Next steps (5 min) |
| demo | 1. Quick recap of your priorities (5 min), 2. Live product demo (20 min), 3. Q&A and next steps (5 min) |
| follow-up | 1. Recap of last conversation (5 min), 2. Updates / proposal review (15 min), 3. Questions and path forward (10 min) |
| qbr | 1. Last quarter review (20 min), 2. Roadmap and upcoming initiatives (15 min), 3. Success metrics and next steps (10 min), 4. Open questions (15 min) |
| intro | 1. Introductions (5 min), 2. What we each do (10 min), 3. Where we might work together (10 min), 4. Next steps (5 min) |

If user provided agenda items, use those instead.

### Time Slot Proposal
If user provided 3 slots: format them in the prospect's timezone.
If no slots provided: list "Please share 2-3 times that work for you" or include calendar booking link.

Convert timezones if needed: display times in both your timezone and the prospect's timezone.

### Video Link
Use provided video link. If none: include placeholder `[Video link — add Zoom/Meet/Teams URL]`.

## Step 4 — Generate Confirmation Email to Prospect

Draft an email to send to the prospect:

```
Subject: [Meeting subject line]

Hi {prospect_name},

I'd love to connect for a [duration]-minute [meeting type] to [one-sentence purpose].

Here are a few times that work for me:
• [Slot 1 in their timezone]
• [Slot 2 in their timezone]
• [Slot 3 in their timezone]

Or feel free to book directly: [calendar link if available]

Agenda:
[agenda bullet points]

[Prep materials section if any]

Video: [link or placeholder]

Looking forward to it!
[Your name]
[Title, Company]
```

Keep the email under 150 words. If using a booking link, simplify to: "Book a time here: [link]" instead of listing slots.

## Step 5 — Book on Calendar (if configured)

### cal.com
```bash
curl -X POST https://api.cal.com/v1/bookings \
  -H "Authorization: Bearer {api_key}" \
  -H "Content-Type: application/json" \
  -d '{
    "eventTypeId": {event_type_id},
    "start": "{slot_datetime_ISO}",
    "end": "{end_datetime_ISO}",
    "responses": { "name": "{prospect_name}", "email": "{prospect_email}" },
    "metadata": { "notes": "{agenda}" }
  }'
```

### Google Calendar
Use the credentials file to authenticate and create an event via the Google Calendar API:
```
POST https://www.googleapis.com/calendar/v3/calendars/primary/events
{ "summary": "{subject}", "description": "{agenda}", "start": {"dateTime": "{slot_ISO}", "timeZone": "{timezone}"}, "end": {"dateTime": "{end_ISO}", "timeZone": "{timezone}"}, "attendees": [{"email": "{prospect_email}"}] }
```

### Outlook
```
POST https://graph.microsoft.com/v1.0/me/events
Authorization: Bearer {access_token}
{ "subject": "{subject}", "body": {"contentType": "Text", "content": "{agenda}"}, "start": {"dateTime": "{slot_ISO}", "timeZone": "{timezone}"}, "end": {"dateTime": "{end_ISO}", "timeZone": "{timezone}"}, "attendees": [{"emailAddress": {"address": "{email}"}}] }
```

If booking: confirm the booked time with the user before sending the calendar invite to the prospect.

## Step 6 — Email Config Discovery (for sending confirmation)

After drafting the invite email, ask: "Would you like to send this to {prospect_name} now?"

If yes, check for email config:
1. `SENDGRID_API_KEY` env var → SendGrid
2. `RESEND_API_KEY` env var → Resend
3. `~/.claude/email-config.json`

If no email config: output the email as a copyable block.

## Step 7 — Save and Confirm

Save to `./meeting-request-{prospect-slug}-{date}.md` with:
- Meeting subject and agenda
- Proposed time slots (in both timezones)
- Email draft (full text)
- Booking status: booked / pending prospect response / draft only

Confirm to the user:
- Meeting invite content summary
- Calendar booking status (if applicable)
- Email sent or saved as draft

## Error Handling

| Error | Action |
|---|---|
| No meeting purpose | Ask: "What's the goal of this meeting? (discovery / demo / follow-up / QBR / intro)" |
| Timezone not provided | Ask: "What timezone is {prospect_name} in?" — default to UTC if unknown |
| No time slots and no calendar | Output invite without slots; include "please share your availability" |
| Calendar booking fails | Output invite content as copyable block; note "Calendar booking failed — book manually" |
| Video link missing | Include placeholder; note "Add your video link before sending" |
| cal.com event type ID unknown | Ask user for their cal.com event type ID, or fall back to booking link only |
