---
name: schedule-demo
description: Schedule a product demo with calendar booking, invite draft, and pre-demo prep checklist. Triggers on phrases like "schedule a demo", "book a product demo", "set up a demo", "demo invite", "book a demo with prospect", "schedule a product walkthrough", "AE SE demo pairing".
license: MIT
compatibility: Designed for Claude Code
---

# /schedule-demo

Draft a product demo invite, optionally book it on the calendar with AE + SE pairing, and generate a pre-demo prep checklist for the seller.

## Step 1 — Gather Inputs

Ask the user for the following.

**Required:**
- Prospect name + email + company
- Product or service to demo

**Optional (ask, don't block on):**
- Preferred demo duration (default: 45 minutes)
- Specific demo flow or agenda topics
- AE + SE pairing — names and emails of both reps
- 3 proposed time slots
- Prospect timezone
- Demo environment URL

## Step 2 — Calendar Config Discovery

Check for existing calendar configuration in this order:

1. **Environment variables** (check in order):
   - `CALCOM_API_KEY` → provider is cal.com
   - `GOOGLE_CALENDAR_CREDENTIALS` (path to credentials JSON) → Google Calendar
   - `OUTLOOK_CLIENT_ID` + `OUTLOOK_CLIENT_SECRET` + `OUTLOOK_TENANT_ID` → Microsoft Outlook
2. **Global config** — `~/.claude/calendar-config.json`
3. **Ask the user** — only if they want to actually book (not just generate the draft)

Calendar config format:
```json
{
  "provider": "calcom",
  "api_key": "cal_xxxx",
  "default_duration_minutes": 45,
  "timezone": "America/New_York",
  "booking_link": "https://cal.com/yourname"
}
```

Supported providers: `calcom`, `google`, `outlook`

If no calendar configured: output the invite as a copyable block.

After collecting config, offer to save to `~/.claude/calendar-config.json`. Always ask permission before writing.

## Step 3 — Check Joint Availability (AE + SE Pairing)

If AE + SE pairing is requested:

**Google Calendar:**
```
POST https://www.googleapis.com/calendar/v3/freeBusy
{
  "timeMin": "{window_start_ISO}",
  "timeMax": "{window_end_ISO}",
  "items": [{"id": "{ae_email}"}, {"id": "{se_email}"}]
}
```

**Outlook:**
```
POST https://graph.microsoft.com/v1.0/me/calendar/getSchedule
{
  "schedules": ["{ae_email}", "{se_email}"],
  "startTime": {"dateTime": "{window_start}", "timeZone": "UTC"},
  "endTime": {"dateTime": "{window_end}", "timeZone": "UTC"},
  "availabilityViewInterval": 30
}
```

Find slots where both AE and SE are free for the demo duration. If no calendar configured, propose 3 slots based on user input.

## Step 4 — Generate Demo Invite

### Subject Line
```
{Your company} Product Demo — {Prospect company}
```

### Agenda (tailored to prospect's use case)

Default demo agenda (adjust based on prospect input):
```
1. Introduction & quick recap of your priorities (5 min)
2. Product walkthrough — {product/use case focus} (25 min)
3. Q&A (10 min)
4. Next steps (5 min)
```

Customization rules:
- If prospect's use case is known: lead the walkthrough section with that workflow
- If demo environment URL provided: include it in the invite body
- If prep materials needed: add "Please have X ready" or "We'll cover Y — let us know if there are specific workflows to prioritize"

### Time Slot Presentation

Convert proposed slots to prospect's timezone. Show:
```
Here are 3 times that work for us:
• {Slot 1 in prospect timezone} ({Slot 1 in your timezone})
• {Slot 2 in prospect timezone}
• {Slot 3 in prospect timezone}

Or book directly: {booking_link if available}
```

### Full Invite Draft
```
Subject: {Your company} Product Demo — {Prospect company}

Hi {prospect_name},

Thanks for your interest in {product}. I'd love to show you how it can help with {use case}.

I've set aside 45 minutes for a live walkthrough. Here are a few times that work:
• {Slot 1}
• {Slot 2}
• {Slot 3}

{Or: Book directly here: {booking_link}}

Agenda:
{agenda bullet points}

{Demo environment: {url} — feel free to explore ahead of time}

Looking forward to it!
{sender name}
{title, company}
```

## Step 5 — Book on Calendar (if configured)

### cal.com
```
POST https://api.cal.com/v1/bookings
Authorization: Bearer {api_key}
{
  "eventTypeId": {event_type_id},
  "start": "{slot_datetime_ISO}",
  "end": "{end_datetime_ISO}",
  "responses": { "name": "{prospect_name}", "email": "{prospect_email}" },
  "metadata": { "notes": "{agenda}", "demo_url": "{demo_url}" }
}
```

### Google Calendar
```
POST https://www.googleapis.com/calendar/v3/calendars/primary/events
{
  "summary": "{subject}",
  "description": "{agenda + demo url}",
  "start": {"dateTime": "{slot_ISO}", "timeZone": "{timezone}"},
  "end": {"dateTime": "{end_ISO}", "timeZone": "{timezone}"},
  "attendees": [
    {"email": "{prospect_email}"},
    {"email": "{ae_email}"},
    {"email": "{se_email}"}
  ]
}
```

### Outlook
```
POST https://graph.microsoft.com/v1.0/me/events
Authorization: Bearer {access_token}
{
  "subject": "{subject}",
  "body": {"contentType": "Text", "content": "{agenda}"},
  "start": {"dateTime": "{slot_ISO}", "timeZone": "{timezone}"},
  "end": {"dateTime": "{end_ISO}", "timeZone": "{timezone}"},
  "attendees": [
    {"emailAddress": {"address": "{prospect_email}"}, "type": "required"},
    {"emailAddress": {"address": "{ae_email}"}, "type": "required"},
    {"emailAddress": {"address": "{se_email}"}, "type": "required"}
  ]
}
```

Confirm booked time with user before sending calendar invite to prospect.

## Step 6 — Email Config Discovery (for sending invite)

After drafting, ask: "Would you like to send this invite to {prospect_name} now?"

If yes, check for email config:
1. `SENDGRID_API_KEY` env var → SendGrid
2. `RESEND_API_KEY` env var → Resend
3. `~/.claude/email-config.json`

If no email config: output as copyable block.

## Step 7 — Generate Pre-Demo Prep Checklist

Generate a seller prep checklist:

```markdown
## Pre-Demo Prep — {prospect_company} ({demo_date})

### Research
- [ ] Review {prospect_company} website and LinkedIn — recent news, team size, tech stack
- [ ] Check CRM for previous interactions, notes, and open items
- [ ] Review their stated use case: {use_case}
- [ ] Check for open support tickets or known issues

### Demo Environment
- [ ] Confirm demo environment URL is live: {demo_url}
- [ ] Load prospect-relevant data or workflow into demo environment
- [ ] Test screen share and audio before the call
- [ ] Have backup screenshots/recording ready in case of demo env failure

### Materials
- [ ] Pull relevant case study for {prospect industry or use case}
- [ ] Prepare 2-3 ROI data points for their use case
- [ ] Have pricing / proposal draft ready if they ask

### Logistics
- [ ] Confirm AE + SE availability: {ae_name} + {se_name}
- [ ] Confirm video link is in calendar invite
- [ ] Send confirmation email to prospect 24 hours before
```

## Step 8 — Save and Confirm

Save to `./demo-request-{prospect-slug}-{date}.md`:
- Invite subject and agenda
- Proposed time slots (in both timezones)
- Full invite email draft
- Booking status
- Pre-demo prep checklist

Confirm to the user:
- Demo invite content summary
- Calendar booking status (booked / pending / draft only)
- Email sent or saved as draft
- Prep checklist saved

## Error Handling

| Error | Action |
|---|---|
| No prospect email | Ask before proceeding |
| Prospect timezone unknown | Ask; default to UTC if skipped |
| No time slots and no calendar | Output invite with "please share your availability" |
| AE/SE calendar check fails | Propose user-provided slots; note "Could not check calendar availability" |
| Calendar booking fails | Output invite as copyable block; note "Book manually" |
| Demo URL not provided | Include placeholder `[Demo environment URL]` |
| cal.com event type ID unknown | Ask user for their event type ID or fall back to booking link |
