# @arkone_ai/crm-pull

A [Claude Code](https://claude.ai/code) skill that pulls deals, contacts, activities, or forecast data from your CRM with filters and saves it locally.

## Install

```bash
npm install -g @arkone_ai/crm-pull
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill crm-pull
```

## Usage

In any Claude Code session:

```
/crm-pull
```

## What it does

- Pulls deals, contacts, activities, or forecast from HubSpot, Salesforce, or Pipedrive with optional filters (stage, owner, date range, company)
- Supports output as Markdown table, CSV, or JSON
- Saves results to `./crm-pull-{object}-{date}.md` (and optionally `.csv` / `.json`)

## License

MIT
