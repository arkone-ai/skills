# @arkone_ai/deal-alert

A [Claude Code](https://claude.ai/code) skill that posts formatted deal update alerts to Slack or Microsoft Teams.

## Install

```bash
npm install -g @arkone_ai/deal-alert
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill deal-alert
```

## Usage

In any Claude Code session:

```
/deal-alert
```

## What it does

- Parses deal updates from free text or pulls from HubSpot, Salesforce, or Pipedrive via deal ID
- Formats alerts using Slack Block Kit or Microsoft Teams Adaptive Cards with type-appropriate emojis (🏆 win, 🔴 loss, ⚠️ at-risk)
- Posts to webhook after user confirmation; falls back to terminal display
- Appends each alert to a monthly log at `./deal-alerts-{YYYY-MM}.md`

## License

MIT
