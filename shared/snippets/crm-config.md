## CRM Config Discovery

Before any CRM operation, check for existing CRM configuration in this order:

1. **Environment variables** (check in order):
   - `HUBSPOT_API_KEY` → provider is HubSpot
   - `SALESFORCE_ACCESS_TOKEN` + `SALESFORCE_INSTANCE_URL` → provider is Salesforce
   - `PIPEDRIVE_API_KEY` → provider is Pipedrive
2. **Global config** — `~/.claude/crm-config.json`
3. **Ask the user** — if no config found, ask for the details below

### CRM config format

```json
{
  "provider": "hubspot",
  "api_key": "pat-xxxx",
  "instance_url": "",
  "default_pipeline": "default",
  "default_owner": ""
}
```

Supported providers: `hubspot`, `salesforce`, `pipedrive`

### What to ask if no config exists

| Question | Required | Default |
|---|---|---|
| CRM provider (hubspot / salesforce / pipedrive) | Yes | — |
| API key / access token | Yes | — |
| Instance URL (Salesforce only) | If Salesforce | — |
| Default pipeline name | No | `default` |
| Default deal owner (name or ID) | No | — |

After collecting answers, offer to save to `~/.claude/crm-config.json` for future use. **Never log or display API keys after saving.**

### API patterns per provider

**HubSpot:**
- Base URL: `https://api.hubapi.com`
- Auth: `Authorization: Bearer {api_key}`
- Deals: `POST /crm/v3/objects/deals`
- Contacts: `POST /crm/v3/objects/contacts`
- Notes: `POST /crm/v3/objects/notes`
- Search: `POST /crm/v3/objects/{object}/search`

**Salesforce:**
- Base URL: `{instance_url}/services/data/v59.0`
- Auth: `Authorization: Bearer {access_token}`
- Opportunities: `POST /sobjects/Opportunity`
- Contacts: `POST /sobjects/Contact`
- Tasks: `POST /sobjects/Task`
- Query: `GET /query?q=SELECT...`

**Pipedrive:**
- Base URL: `https://api.pipedrive.com/v1`
- Auth: `?api_token={api_key}`
- Deals: `POST /deals`
- Persons: `POST /persons`
- Notes: `POST /notes`
- Activities: `POST /activities`

### If no CRM config and user declines setup

Skip CRM operations. Output results locally (Markdown/CSV) and tell the user:
> "To enable CRM sync, set `HUBSPOT_API_KEY` env var or run this skill again and provide CRM config when prompted."

### Fallback: No-CRM mode

For startups without a CRM, skills should fall back to local tracking:
- Save deal/pipeline data as CSV or Markdown tables
- Use a local `./pipeline.csv` or `./deals.md` file
- Still provide full analysis — just skip the API sync step
