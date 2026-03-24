# @arkone_ai/activity-log

A [Claude Code](https://claude.ai/code) skill that parses a natural language activity description, extracts structured fields, previews the log entry, and writes it to CRM (as note/task/activity) + always appends to a local `./activity-log.md` file.

## Install

```bash
npm install -g @arkone_ai/activity-log
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill activity-log
```

## Usage

In any Claude Code session:

```
/activity-log
```

## What it does

- Parses free-text activity descriptions (calls, meetings, emails, demos) to extract company, contact, type, duration, outcomes, and next steps
- Shows a structured preview and requires confirmation before writing to HubSpot / Salesforce / Pipedrive via API
- Always appends a formatted entry to `./activity-log.md` regardless of CRM status — local log works even without CRM

## License

MIT
