---
name: deal-create
description: Create a new deal in CRM from company, contact, and deal details. Triggers on phrases like "create a new deal", "add deal to CRM", "log new deal", "new opportunity in Salesforce", "create deal in HubSpot", "add to pipeline".
license: MIT
compatibility: Designed for Claude Code
---

# /deal-create

Create a new deal in HubSpot, Salesforce, or Pipedrive — including contact record, deal record, association, and initial note — with duplicate detection and confirmation before writing.

## Step 1 — Gather Inputs

Ask the user for the following before proceeding.

**Required:**
- Company name
- Contact: name + email + role/title
- Deal description (what product/service is being sold and why they're interested)

**Optional (ask, don't block on):**
- Deal value (ARR, contract value, or one-time)
- Expected close date
- Pipeline and stage (default: first stage in pipeline)
- Deal owner (rep name — defaults to configured default_owner or the API key owner)
- Lead source (how this lead came in: inbound / referral / outbound / event / other)
- Notes from first conversation (key pain points, use case, decision-maker info)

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

If no CRM configured: output a structured deal summary and offer to save to `./new-deal-{company-slug}-{date}.md`.

After collecting config, offer to save to `~/.claude/crm-config.json`. Never display API keys after saving.

## Step 3 — Check for Duplicates

Before creating anything, search CRM for existing records:

**Check for existing company/contact:**

HubSpot:
```
POST https://api.hubapi.com/crm/v3/objects/contacts/search
{ "filterGroups": [{ "filters": [{ "propertyName": "email", "operator": "EQ", "value": "{email}" }] }] }
```
Also search companies by name:
```
POST https://api.hubapi.com/crm/v3/objects/companies/search
{ "filterGroups": [{ "filters": [{ "propertyName": "name", "operator": "CONTAINS_TOKEN", "value": "{company_name}" }] }] }
```

Salesforce:
```
GET .../query?q=SELECT Id,Name,Email FROM Contact WHERE Email='{email}'
GET .../query?q=SELECT Id,Name FROM Account WHERE Name LIKE '%{company_name}%'
```

Pipedrive:
```
GET https://api.pipedrive.com/v1/persons/search?term={email}&api_token={api_key}
GET https://api.pipedrive.com/v1/organizations/search?term={company_name}&api_token={api_key}
```

**If duplicates found:**
Show the existing records to the user:
```
⚠ Found existing records:
  Contact: Jane Smith <jane@acme.com> (ID: 12345) — already in CRM
  Company: Acme Corp (ID: 67890) — already in CRM

Options:
  1. Link new deal to existing contact and company
  2. Create new contact/company (and link new deal to both)
  3. Cancel
```
Wait for user choice before proceeding.

## Step 4 — Create Records

Proceed in this order. Show the user what will be created before submitting (preview), then require confirmation.

### 4a — Create Contact (if new)

**HubSpot:**
```
POST https://api.hubapi.com/crm/v3/objects/contacts
Authorization: Bearer {api_key}
{
  "properties": {
    "firstname": "{first_name}",
    "lastname": "{last_name}",
    "email": "{email}",
    "jobtitle": "{role}",
    "company": "{company_name}"
  }
}
```

**Salesforce:**
```
POST {instance_url}/services/data/v59.0/sobjects/Contact
{ "FirstName": "{first}", "LastName": "{last}", "Email": "{email}", "Title": "{role}", "AccountId": "{account_id_if_exists}" }
```

**Pipedrive:**
```
POST https://api.pipedrive.com/v1/persons?api_token={api_key}
{ "name": "{full_name}", "email": [{"value": "{email}"}], "job_title": "{role}", "org_id": "{org_id_if_exists}" }
```

### 4b — Create Deal

Deal name format: `{company_name} — {product/service being sold}`

**HubSpot:**
```
POST https://api.hubapi.com/crm/v3/objects/deals
{
  "properties": {
    "dealname": "{deal_name}",
    "pipeline": "{pipeline}",
    "dealstage": "{first_stage}",
    "amount": "{value}",
    "closedate": "{close_date}",
    "hubspot_owner_id": "{owner_id}",
    "lead_source": "{source}"
  }
}
```

**Salesforce:**
```
POST .../sobjects/Opportunity
{ "Name": "{deal_name}", "StageName": "Prospecting", "CloseDate": "{close_date}", "Amount": {value}, "AccountId": "{account_id}", "LeadSource": "{source}" }
```

**Pipedrive:**
```
POST https://api.pipedrive.com/v1/deals?api_token={api_key}
{ "title": "{deal_name}", "value": {value}, "expected_close_date": "{close_date}", "person_id": {contact_id}, "org_id": {org_id}, "stage_id": {first_stage_id} }
```

### 4c — Associate Contact to Deal

HubSpot: `PUT https://api.hubapi.com/crm/v3/objects/deals/{deal_id}/associations/contacts/{contact_id}/deal_to_contact`
Salesforce: Use `OpportunityContactRole` — `POST .../sobjects/OpportunityContactRole { "OpportunityId": "{deal_id}", "ContactId": "{contact_id}", "Role": "Decision Maker" }`
Pipedrive: Already linked via person_id in deal creation.

### 4d — Create Initial Note

Note body: full context from the user — pain points, use case, how they came in, key quotes from first conversation.

HubSpot: `POST https://api.hubapi.com/crm/v3/objects/notes` with `hs_note_body` and associations to deal + contact
Salesforce: `POST .../sobjects/Task { "Subject": "Initial deal context", "Description": "{notes}", "WhatId": "{deal_id}", "WhoId": "{contact_id}", "ActivityDate": "{today}" }`
Pipedrive: `POST https://api.pipedrive.com/v1/notes?api_token={api_key} { "content": "{notes}", "deal_id": {deal_id} }`

## Step 5 — Confirm and Log

Show confirmation with all created records and their CRM IDs/links:
```
✓ Deal created in HubSpot
  Contact: Jane Smith (ID: 12345) — https://app.hubspot.com/contacts/...
  Deal: Acme Corp — Enterprise License (ID: 67890) — https://app.hubspot.com/deals/...
  Note: Created (ID: 11111)
```

Append to `./deal-create-log-{date}.md`:
```
## [timestamp] — {company_name}
- Deal: {deal_name}
- Contact: {contact_name} <{email}>
- Value: ${amount}
- Close date: {close_date}
- CRM deal ID: {id}
```

## Error Handling

| Error | Action |
|---|---|
| No CRM configured | Output structured deal summary; offer to save to `./new-deal-{slug}-{date}.md` |
| Duplicate contact found | Show existing record; ask user to link or create new |
| First stage not found | Fetch available stages and ask user to pick |
| Owner not found | Omit owner field; note "Owner not set — assign in CRM" |
| API 401/403 | "CRM authentication failed — check your API key" |
| API 500 | Output locally and ask user to enter manually |
| Close date in past | Warn and ask user to confirm or update |
