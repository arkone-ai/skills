---
name: contact-create
description: Create a new contact in CRM from any input format (business card, email signature, LinkedIn URL, free text). Triggers on phrases like "add contact to CRM", "create contact", "log this contact", "add to HubSpot", "new contact in Salesforce", "save this business card".
license: MIT
compatibility: Designed for Claude Code
---

# /contact-create

Parse contact details from any format (business card text, email signature, LinkedIn URL, free text), check for duplicates, and create the contact in CRM — with optional deal association and confirmation before writing.

## Step 1 — Gather Inputs

Ask the user for the following.

**Required:**
- Contact details in any format:
  - Business card text (paste the text)
  - Email signature (paste)
  - LinkedIn profile URL
  - Free text (e.g., "Jane Smith, VP Sales at Acme, jane@acme.com, met at SaaStr")

**Optional (ask, don't block on):**
- Which deal to associate this contact with (deal name or ID)
- Notes about the contact (relationship context, how you know them, key details)
- Relationship context (e.g., "introduced by John", "met at SaaStr booth")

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

If no CRM configured: format the contact as a vCard block and save to `./contacts-{date}.md` (append-based log).

After collecting config, offer to save to `~/.claude/crm-config.json`. Never display API keys after saving.

## Step 3 — Parse the Input

Extract the following fields from whatever format was provided:

| Field | Parse rule |
|---|---|
| First name | Split full name on first space |
| Last name | Remaining after first name |
| Email | Match email pattern |
| Phone | Match phone pattern (any format) |
| Company | "at [Company]", "Company: [name]", or domain of email |
| Title / role | "VP Sales", "CEO", "Director of…" patterns |
| LinkedIn URL | URL matching linkedin.com/in/ |
| Location | City, state, country if mentioned |
| Notes | Anything else that doesn't map to a field |

If LinkedIn URL is provided: use WebFetch to pull the public profile page and extract: name, title, company, location. Note: LinkedIn may block scraping — if blocked, use the provided info only and note "LinkedIn profile not fetched."

## Step 4 — Check for Duplicates

Before creating anything, search CRM for existing contacts:

**HubSpot:**
```
POST https://api.hubapi.com/crm/v3/objects/contacts/search
Authorization: Bearer {api_key}
{
  "filterGroups": [{ "filters": [{ "propertyName": "email", "operator": "EQ", "value": "{email}" }] }]
}
```
If no email, search by name:
```
{ "filterGroups": [{ "filters": [{ "propertyName": "lastname", "operator": "EQ", "value": "{last_name}" }, { "propertyName": "company", "operator": "CONTAINS_TOKEN", "value": "{company}" }] }] }
```

**Salesforce:**
```
GET {instance_url}/services/data/v59.0/query?q=SELECT Id,Name,Email,Title,Account.Name FROM Contact WHERE Email='{email}'
Authorization: Bearer {access_token}
```

**Pipedrive:**
```
GET https://api.pipedrive.com/v1/persons/search?term={email}&api_token={api_key}
```

**If a match is found:**
Show the existing record to the user:
```
⚠ Found existing contact:
  Jane Smith <jane@acme.com> — VP Sales at Acme Corp (CRM ID: 12345)
  Last activity: 2026-02-15

Options:
  1. Skip (contact already exists — no action needed)
  2. Update existing contact with new details
  3. Create anyway (duplicate)
```

Wait for user choice.

## Step 5 — Preview and Confirm

Show the user a preview of what will be created:

```
Creating new contact in HubSpot:
  Name:    Jane Smith
  Email:   jane@acme.com
  Title:   VP Sales
  Company: Acme Corp
  Phone:   +1 (555) 123-4567
  Notes:   Met at SaaStr. Introduced by John. Interested in enterprise plan.

Associate with deal: Acme Corp — Enterprise License (ID: 67890)? (yes/no)

Proceed? (yes / no / edit)
```

Wait for confirmation before writing.

## Step 6 — Create the Contact

**HubSpot:**
```
POST https://api.hubapi.com/crm/v3/objects/contacts
Authorization: Bearer {api_key}
{
  "properties": {
    "firstname": "{first_name}",
    "lastname": "{last_name}",
    "email": "{email}",
    "phone": "{phone}",
    "jobtitle": "{title}",
    "company": "{company}",
    "city": "{location}",
    "hs_linkedin_url": "{linkedin_url}"
  }
}
```

**Salesforce:**
```
POST {instance_url}/services/data/v59.0/sobjects/Contact
{
  "FirstName": "{first}", "LastName": "{last}", "Email": "{email}",
  "Phone": "{phone}", "Title": "{title}", "AccountId": "{account_id_if_found}"
}
```

**Pipedrive:**
```
POST https://api.pipedrive.com/v1/persons?api_token={api_key}
{
  "name": "{full_name}",
  "email": [{"value": "{email}", "primary": true}],
  "phone": [{"value": "{phone}", "primary": true}],
  "job_title": "{title}",
  "org_id": "{org_id_if_found}"
}
```

### Associate to Deal (if requested)

HubSpot: `PUT https://api.hubapi.com/crm/v3/objects/contacts/{contact_id}/associations/deals/{deal_id}/contact_to_deal`
Salesforce: `POST .../sobjects/OpportunityContactRole { "OpportunityId": "{deal_id}", "ContactId": "{contact_id}" }`
Pipedrive: Already via person_id when updating the deal.

### Add Note (if notes provided)

HubSpot: `POST https://api.hubapi.com/crm/v3/objects/notes` with `hs_note_body` and association to contact
Salesforce: `POST .../sobjects/Task` with `WhoId = contact_id`
Pipedrive: `POST https://api.pipedrive.com/v1/notes?api_token={api_key}` with `person_id`

## Step 7 — Log and Confirm

Append to `./contacts-{date}.md`:
```
## [timestamp] — Jane Smith (Acme Corp)
- Email: jane@acme.com | Title: VP Sales
- CRM ID: 12345 | Provider: HubSpot
- Deal association: Acme Corp — Enterprise License
- Notes: Met at SaaStr. Introduced by John.
```

Confirm to the user:
- Contact created: name, company, CRM ID
- Deal association (if set)
- Note created (if notes provided)

## Error Handling

| Error | Action |
|---|---|
| No CRM configured | Format as vCard block; append to `./contacts-{date}.md` |
| Email not found in input | Ask: "What's {name}'s email address?" — proceed without if user skips |
| Duplicate found | Show existing record; let user decide (skip/update/create) |
| Company not in CRM (Salesforce) | Create contact without AccountId; note "Company not linked" |
| LinkedIn fetch blocked | Use provided data only; note "LinkedIn not fetched" |
| API 401/403 | "CRM auth failed — check API key" |
| Required field missing | List which fields are missing; ask if user wants to proceed without them |
