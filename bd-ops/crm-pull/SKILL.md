---
name: crm-pull
description: Pull deals, contacts, activities, or forecast data from CRM. Triggers on phrases like "pull CRM data", "export deals from HubSpot", "list open deals", "show pipeline", "pull contacts from Salesforce", "get activities from CRM", "forecast report", "show me deals by stage".
license: MIT
compatibility: Designed for Claude Code
---

# /crm-pull

Pull structured data from your CRM — deals, contacts, activities, or forecast — with optional filters, and save it as a Markdown table, CSV, or JSON file.

## Step 1 — Gather Inputs

Ask the user for the following.

**Required:**
- What to pull: `deals` / `contacts` / `activities` / `forecast`

**Optional (ask, don't block on):**
- Filters: stage, owner, date range, company name
- Output format: `markdown` (default) / `csv` / `json`
- Specific fields to include
- Pipeline name (if multiple pipelines)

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

If no CRM configured: tell the user what CRM config is needed and offer to set it up. Do not proceed to pull steps.

After collecting config, offer to save to `~/.claude/crm-config.json`. Never display API keys after saving.

## Step 3 — Pull from CRM

### Pull: Deals

Fetch open deals with stage, value, owner, close date, last activity.

**HubSpot:**
```
POST https://api.hubapi.com/crm/v3/objects/deals/search
Authorization: Bearer {api_key}
{
  "filterGroups": [{
    "filters": [
      { "propertyName": "pipeline", "operator": "EQ", "value": "{pipeline}" },
      { "propertyName": "dealstage", "operator": "EQ", "value": "{stage}" }
    ]
  }],
  "properties": ["dealname", "dealstage", "amount", "closedate", "hubspot_owner_id", "hs_lastmodifieddate"],
  "limit": 100
}
```
Remove filters not specified by user. Apply `owner` filter via `hubspot_owner_id` EQ. Apply date range via `closedate` BETWEEN.

**Salesforce:**
```
GET {instance_url}/services/data/v59.0/query?q=SELECT Id,Name,StageName,Amount,CloseDate,OwnerId,LastModifiedDate FROM Opportunity WHERE IsClosed=false {AND StageName='{stage}'} {AND CloseDate >= {start} AND CloseDate <= {end}} ORDER BY CloseDate ASC LIMIT 200
Authorization: Bearer {access_token}
```

**Pipedrive:**
```
GET https://api.pipedrive.com/v1/deals?status=open&stage_id={stage_id}&user_id={user_id}&api_token={api_key}&limit=100
```

### Pull: Contacts

Fetch contacts with name, email, company, title, last activity.

**HubSpot:**
```
POST https://api.hubapi.com/crm/v3/objects/contacts/search
{
  "filterGroups": [{ "filters": [{ "propertyName": "company", "operator": "CONTAINS_TOKEN", "value": "{company}" }] }],
  "properties": ["firstname", "lastname", "email", "company", "jobtitle", "hs_last_sales_activity_date"],
  "limit": 100
}
```

**Salesforce:**
```
GET .../query?q=SELECT Id,FirstName,LastName,Email,AccountId,Title,LastModifiedDate FROM Contact WHERE Account.Name LIKE '%{company}%' ORDER BY LastModifiedDate DESC LIMIT 200
```

**Pipedrive:**
```
GET https://api.pipedrive.com/v1/persons/search?term={company}&api_token={api_key}&limit=100
```

### Pull: Activities

Fetch recent tasks, notes, and calls — filter by deal, contact, or date range.

**HubSpot:**
```
POST https://api.hubapi.com/crm/v3/objects/notes/search
{
  "filterGroups": [{ "filters": [{ "propertyName": "hs_timestamp", "operator": "GTE", "value": "{start_ms}" }] }],
  "properties": ["hs_note_body", "hs_timestamp", "hubspot_owner_id"],
  "limit": 100
}
```

**Salesforce:**
```
GET .../query?q=SELECT Id,Subject,Description,ActivityDate,WhatId,WhoId,Type FROM Task WHERE ActivityDate >= {start} {AND WhatId='{deal_id}'} ORDER BY ActivityDate DESC LIMIT 200
```

**Pipedrive:**
```
GET https://api.pipedrive.com/v1/activities?type=call,email,meeting&start_date={start}&end_date={end}&api_token={api_key}
```

### Pull: Forecast

Fetch deals closing this month/quarter grouped by rep with weighted value.

Calculate current month/quarter date range automatically.

**HubSpot:** Search deals where `closedate` is within the period. Group results by owner. Apply probability weighting if available.

**Salesforce:**
```
GET .../query?q=SELECT OwnerId,StageName,Amount,Probability,CloseDate FROM Opportunity WHERE IsClosed=false AND CloseDate >= {period_start} AND CloseDate <= {period_end} ORDER BY OwnerId,CloseDate
```

**Pipedrive:** Use `GET /v1/deals?status=open&api_token={api_key}` and filter client-side by expected close date.

For forecast: group by rep/owner, sum amounts, compute weighted total (amount × probability).

## Step 4 — Format Output

### Markdown Table (default)

**Deals:**
```
# CRM Pull — Deals (as of {date})
Filters: {applied filters}

| Deal Name | Stage | Value | Owner | Close Date | Last Activity |
|---|---|---|---|---|---|
| Acme Corp | Contract Sent | $45,000 | Alice | 2026-03-31 | 2026-03-22 |
```

**Contacts:**
```
| Name | Email | Company | Title | Last Activity |
|---|---|---|---|---|
```

**Activities:**
```
| Date | Type | Subject | Deal/Contact | Owner |
|---|---|---|---|---|
```

**Forecast:**
```
| Rep | # Deals | Total Pipeline | Weighted Value | Closing This Month |
|---|---|---|---|---|
```

### CSV

If `csv` requested, also generate a CSV version with the same columns.

### JSON

If `json` requested, output the raw API response array formatted with jq-style pretty print.

## Step 5 — Save Output

Save Markdown table to `./crm-pull-{object}-{date}.md`.
If CSV requested, also save `./crm-pull-{object}-{date}.csv`.
If JSON requested, also save `./crm-pull-{object}-{date}.json`.

Confirm to the user:
- Object type pulled and record count
- Filters applied
- Files saved

## Error Handling

| Error | Action |
|---|---|
| No CRM configured | Tell user what config is needed; offer to set up; do not attempt pull |
| 401 Unauthorized | "CRM credentials expired — re-enter your API key or refresh your token" |
| 429 Rate Limited | Wait 5 seconds and retry once; if still 429, inform user |
| Empty results | "No records found — your filters may be too narrow. Try removing the stage or date filter." |
| Stage name not found | List available stages and ask user to pick |
| Provider not supported | "Only HubSpot, Salesforce, and Pipedrive are supported" |
| Date range invalid | Ask user to clarify start and end dates |
