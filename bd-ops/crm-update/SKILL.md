---
name: crm-update
description: Update a CRM deal from a natural language description of what happened. Triggers on phrases like "update CRM", "log this deal update", "moved to next stage", "update the deal in HubSpot", "CRM note", "log deal progress", "update Salesforce deal".
license: MIT
compatibility: Designed for Claude Code
---

# /crm-update

Parse a natural language deal update, find the matching deal in CRM, show a diff of what will change, and update deal fields + log a note — with confirmation before writing.

## Step 1 — Gather Inputs

Ask the user for the following.

**Required:**
- A natural language description of what happened (e.g., "Moved Acme to negotiation, they want a custom SLA, next call Thursday with CFO")

**Optional (ask, don't block on):**
- Specific deal name, company name, or CRM deal ID (speeds up the lookup)
- CRM field overrides (if they want to set specific fields directly)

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

If no CRM configured: parse the input and output a structured summary the user can manually enter. Offer to save to `./crm-update-log-{date}.md`.

After collecting config, offer to save to `~/.claude/crm-config.json`. Never log or display API keys after saving.

## Step 3 — Parse the Natural Language Input

Extract the following signals from the user's description:

| Signal | Example input | Extracted value |
|---|---|---|
| Company / deal name | "Acme", "the Acme deal" | company: Acme |
| Stage change | "moved to negotiation", "advanced to demo" | new stage: negotiation |
| Next step | "next call Thursday", "demo scheduled for Friday" | next_step: call, next_step_date: Thursday |
| New contacts / stakeholders | "CFO is now involved", "looping in Jane Smith" | new contact: CFO at Acme |
| Deal amount change | "$45K ARR", "deal size is now $80K" | amount: 45000 |
| Close date update | "closing end of month", "targeting June 30" | close_date: [date] |
| Activity that happened | "had a call", "sent the proposal", "did a demo" | activity: call/proposal/demo |
| Custom notes | anything that doesn't map to a field | note body |

Convert relative dates to absolute dates (e.g., "Thursday" → next Thursday's date based on current date 2026-03-24).

## Step 4 — Find the Deal in CRM

Search the CRM for the deal using extracted company/deal name:

**HubSpot:**
```
POST https://api.hubapi.com/crm/v3/objects/deals/search
Authorization: Bearer {api_key}
{
  "filterGroups": [{ "filters": [{ "propertyName": "dealname", "operator": "CONTAINS_TOKEN", "value": "{company_name}" }] }],
  "properties": ["dealname", "dealstage", "amount", "closedate", "hubspot_owner_id"]
}
```

**Salesforce:**
```
GET {instance_url}/services/data/v59.0/query?q=SELECT Id,Name,StageName,Amount,CloseDate FROM Opportunity WHERE Name LIKE '%{company_name}%'
Authorization: Bearer {access_token}
```

**Pipedrive:**
```
GET https://api.pipedrive.com/v1/deals/search?term={company_name}&api_token={api_key}
```

If multiple deals match: list all matches and ask the user to pick one before proceeding.
If no deal found: ask user to confirm company/deal name or provide a CRM deal ID directly.

## Step 5 — Show Diff and Confirm

Before making any changes, show the user exactly what will be updated:

```
Deal: Acme Corp — Enterprise License
CRM: HubSpot

Changes:
  Stage:      Qualification → Negotiation
  Close date: 2026-04-30 → 2026-05-15
  Amount:     (unchanged)

New note:
  "Call with John (CFO) on 2026-03-27. They want a custom SLA.
   Next call Thursday 2026-03-27 with CFO to discuss SLA terms."

Proceed? (yes / no / edit)
```

Wait for user confirmation before writing any changes to CRM.

## Step 6 — Update CRM

On confirmation, perform updates:

**Update deal fields:**

HubSpot: `PATCH https://api.hubapi.com/crm/v3/objects/deals/{deal_id}`
Salesforce: `PATCH {instance_url}/services/data/v59.0/sobjects/Opportunity/{deal_id}`
Pipedrive: `PUT https://api.pipedrive.com/v1/deals/{deal_id}?api_token={api_key}`

**Create activity note:**

HubSpot: `POST https://api.hubapi.com/crm/v3/objects/notes` with association to deal
Salesforce: `POST {instance_url}/services/data/v59.0/sobjects/Task` with WhatId = deal_id
Pipedrive: `POST https://api.pipedrive.com/v1/notes` with deal_id

Note body: include full context — what happened, key details, next steps.

## Step 7 — Log and Confirm

Append a log entry to `./crm-update-log-{date}.md`:
```
## [timestamp] — Acme Corp
- Stage: Qualification → Negotiation
- Note logged: [note summary]
- CRM deal ID: [id]
```

Confirm to the user:
- Deal updated: name, ID, provider
- Fields changed (list each)
- Note/activity created (with ID)

## Error Handling

| Error | Action |
|---|---|
| No CRM configured | Parse input, output structured summary; offer to save to local log |
| Multiple deals match | List all matches, ask user to pick |
| Deal not found | Ask: "I couldn't find a deal for '{company}' — can you provide the exact deal name or ID?" |
| Stage value not valid | Fetch valid stages from CRM and ask user to pick |
| API 401/403 | Say: "CRM authentication failed — check your API key in `~/.claude/crm-config.json`" |
| API 500 | Retry once; if fails again, output update locally and ask user to apply manually |
