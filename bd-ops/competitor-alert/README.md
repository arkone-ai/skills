# @arkone_ai/competitor-alert

A [Claude Code](https://claude.ai/code) skill that searches for competitor news and posts formatted intelligence alerts to Slack or Teams.

## Install

```bash
npm install -g @arkone_ai/competitor-alert
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill competitor-alert
```

## Usage

In any Claude Code session:

```
/competitor-alert
```

## What it does

- Searches for recent competitor news (funding, pricing, launches, partnerships, acquisitions) across multiple sources including TechCrunch and VentureBeat
- Classifies significance (Critical / Notable / Low) and posts formatted alerts to Slack (Block Kit) or Teams (Adaptive Card) with suggested BD responses
- Appends all alerts to `./competitor-alerts-{date}.md` for a running intelligence log

## License

MIT
