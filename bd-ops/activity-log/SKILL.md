---
name: activity-log
description: Log a sales activity (call, meeting, email, demo) to CRM and a local log file. Triggers on phrases like "log a call", "log this meeting", "record activity in CRM", "log demo to Salesforce", "add activity to HubSpot", "log what happened", "track this interaction".
license: MIT
compatibility: Designed for Claude Code
---

# /activity-log

Parse a natural language activity description, extract structured fields, show a preview, and log the activity to CRM (as note/task/call) + always append to a local `./activity-log.md` file.

## Step 1 — Gather Inputs

Ask the user for the following.

**Required:**
- Activity description in free text (e.g., "call with John at Acme, 30 mins, discussed pricing, he'll loop in CFO next week")

**Optional (ask, don't block on):**
- Company name or deal ID (helps find the right CRM record faster)
- Activity type override: call / meeting / email / demo / other
- Duration (if not mentioned in description)
- Outcome (what was decided or agreed)
- Next step with date (what happens next and when)

## Step 2 — CRM Config Discovery

Check for existing CRM configuration in this order:

1. **Environment variables** (check in order):
   - `HUBSPOT_API_KEY` → provider is HubSpot
   - `SALESFORCE_ACCESS_TOKEN` + `SALESFORCE_INSTANCE_URL` → provider is Salesforce
   - `PIPEDRIVE_API_KEY` → provider is Pipedrive
2. **Global config** — `~/.claude/crm-config.json`
3. **Ask the user** — if no config found

CRM config format:
```json
{
  "provider": "hubspot",
  "api_key": "pat-xxxx",
  "instance_url": "",
  "default_pipeline": "default",
  "default_owner": ""
}
```

If no CRM configured: skip CRM steps. Format the activity as a structured log entry and append to `./activity-log.md`.

## Step 3 — Parse the Activity Description

Extract the following fields from the user's free-text input:

| Field | Inference rule | Example |
|---|---|---|
| Company / contact | Look for company names, person names | "John at Acme" → company: Acme, contact: John |
| Activity type | Keywords: "call" → call, "meeting"/"met" → meeting, "email"/"sent" → email, "demo" → demo | "call with John" → type: call |
| Duration | Look for time expressions | "30 mins" → 30 minutes |
| Attendees | Names mentioned | "John, Sarah from Acme" |
| Outcomes | What was decided, learned, or agreed | "they want a custom SLA" |
| Next steps | Future actions or follow-ups | "he'll loop in CFO next week" |
| Activity date | If mentioned; default to today (2026-03-24) | "yesterday" → 2026-03-23 |

Convert relative dates to absolute dates based on today's date (2026-03-24).

## Step 4 — Find Deal/Contact in CRM

Search for the company/contact in CRM using the extracted name:

**HubSpot:**
```
POST https://api.hubapi.com/crm/v3/objects/contacts/search
Authorization: Bearer {api_key}
{ "filterGroups": [{ "filters": [{ "propertyName": "company", "operator": "CONTAINS_TOKEN", "value": "{company}" }] }] }
```
Also search deals:
```
POST https://api.hubapi.com/crm/v3/objects/deals/search
{ "filterGroups": [{ "filters": [{ "propertyName": "dealname", "operator": "CONTAINS_TOKEN", "value": "{company}" }] }] }
```

**Salesforce:**
```
GET .../query?q=SELECT Id,Name FROM Contact WHERE Account.Name LIKE '%{company}%'
GET .../query?q=SELECT Id,Name FROM Opportunity WHERE Account.Name LIKE '%{company}%'
```

**Pipedrive:**
```
GET https://api.pipedrive.com/v1/deals/search?term={company}&api_token={api_key}
```

If multiple matches: list them and ask the user to pick. If none found: proceed without CRM association (still log locally).

## Step 5 — Preview and Confirm

Show a preview of what will be logged before committing:

```
Activity Preview:
  Type:     Call
  Date:     2026-03-24
  Duration: 30 minutes
  With:     John (Acme Corp)
  Deal:     Acme Corp — Enterprise License (ID: 12345)

  Note body:
  "Call with John at Acme, 30 mins. Discussed pricing.
   Outcome: They want a custom SLA proposal.
   Next step: John will loop in CFO — follow up next week."

Log to CRM? (yes / no / edit note)
```

Wait for confirmation before writing to CRM.

## Step 6 — Log to CRM

On confirmation, log the activity via CRM API:

**HubSpot — Create Note:**
```
POST https://api.hubapi.com/crm/v3/objects/notes
Authorization: Bearer {api_key}
{
  "properties": {
    "hs_note_body": "{note_body}",
    "hs_timestamp": "{activity_date_ms}"
  },
  "associations": [
    { "to": { "id": "{deal_id}" }, "types": [{ "associationCategory": "HUBSPOT_DEFINED", "associationTypeId": 214 }] },
    { "to": { "id": "{contact_id}" }, "types": [{ "associationCategory": "HUBSPOT_DEFINED", "associationTypeId": 202 }] }
  ]
}
```

**Salesforce — Create Task:**
```
POST {instance_url}/services/data/v59.0/sobjects/Task
{
  "Subject": "{activity_type} — {company}",
  "Description": "{note_body}",
  "WhatId": "{deal_id}",
  "WhoId": "{contact_id}",
  "ActivityDate": "{activity_date}",
  "Status": "Completed",
  "Type": "{activity_type}"
}
```

**Pipedrive — Create Activity:**
```
POST https://api.pipedrive.com/v1/activities?api_token={api_key}
{
  "subject": "{activity_type} — {company}",
  "type": "{call|meeting|email|demo}",
  "note": "{note_body}",
  "deal_id": {deal_id},
  "person_id": {contact_id},
  "due_date": "{activity_date}",
  "duration": "{HH:MM}",
  "done": 1
}
```

## Step 7 — Log Locally and Confirm

**Always** append to `./activity-log.md` regardless of CRM status:

```markdown
## 2026-03-24 14:32 — Call with John (Acme Corp)
- Type: Call | Duration: 30 min
- Deal: Acme Corp — Enterprise License
- Attendees: John (Acme, unknown title)
- Outcome: Discussed pricing. They want a custom SLA proposal.
- Next step: Loop in CFO — follow up next week (est. 2026-03-31)
- CRM: HubSpot note logged (ID: abc123)
```

Confirm to the user:
- Activity type and date
- CRM record updated (deal/contact names and IDs)
- Note ID (if CRM write succeeded)
- Local log updated at `./activity-log.md`

## Error Handling

| Error | Action |
|---|---|
| No CRM configured | Log locally only; format as structured entry |
| Company not found in CRM | Log note without association; note "No CRM record found for {company}" |
| Multiple deals match | List matches; ask user to pick; if user skips, log without association |
| Activity type ambiguous | Default to "note"; let user override |
| Duration not mentioned | Log without duration field |
| API 401/403 | "CRM auth failed — check API key"; log locally only |
| API 500 | Log locally; display CRM entry for manual entry |
