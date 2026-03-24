# @arkone_ai/contact-create

A [Claude Code](https://claude.ai/code) skill that creates a new CRM contact from any input format — business card, email signature, LinkedIn URL, or free text — with duplicate detection, deal association, and confirmation before writing.

## Install

```bash
npm install -g @arkone_ai/contact-create
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill contact-create
```

## Usage

In any Claude Code session:

```
/contact-create
```

## What it does

- Parses contact details from any format (business card paste, email signature, LinkedIn URL, or free text) and checks CRM for duplicates before creating
- Creates the contact in HubSpot / Salesforce / Pipedrive with optional deal association and notes; shows a preview and requires confirmation before writing
- Falls back to a local vCard-style log at `./contacts-{date}.md` if no CRM is configured

## License

MIT
