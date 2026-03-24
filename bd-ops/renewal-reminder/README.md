# @arkone_ai/renewal-reminder

A [Claude Code](https://claude.ai/code) skill that pulls upcoming contract renewals from your CRM and sends formatted alerts to Slack or email with health signals and recommended actions.

## Install

```bash
npm install -g @arkone_ai/renewal-reminder
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill renewal-reminder
```

## Usage

In any Claude Code session:

```
/renewal-reminder
```

## What it does

- Pulls accounts renewing in the next 90 days from HubSpot, Salesforce, or Pipedrive and groups them by urgency (30 / 60 / 90 days)
- Derives account health signals from CRM activity and suggests recommended actions per urgency tier
- Posts grouped Slack (Block Kit) or email alerts and saves a renewal tracker to `./renewal-reminders-{date}.md`

## License

MIT
