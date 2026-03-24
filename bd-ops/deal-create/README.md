# @arkone_ai/deal-create

A [Claude Code](https://claude.ai/code) skill that creates a new deal in HubSpot, Salesforce, or Pipedrive — with duplicate detection, contact creation, deal association, and an initial note — all with confirmation before writing.

## Install

```bash
npm install -g @arkone_ai/deal-create
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill deal-create
```

## Usage

In any Claude Code session:

```
/deal-create
```

## What it does

- Checks for duplicate contacts and companies before creating anything; warns user and asks how to proceed if found
- Creates contact record, deal record, associates them, and logs an initial note with full deal context in one workflow
- Saves a deal creation log to `./deal-create-log-{date}.md` and returns CRM links for all created records

## License

MIT
