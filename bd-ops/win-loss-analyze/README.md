# @arkone_ai/win-loss-analyze

A [Claude Code](https://claude.ai/code) skill that analyzes win/loss data to identify patterns, themes, and actionable insights.

## Install

```bash
npm install -g @arkone_ai/win-loss-analyze
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill win-loss-analyze
```

## Usage

In any Claude Code session:

```
/win-loss-analyze
```

## What it does

- Accepts CRM exports (CSV), interview notes, or deal summaries as input
- Identifies top win reasons, loss reasons, competitor patterns, and objection frequency — all ranked
- Analyzes feature gaps, pricing feedback, and sales cycle data across all deals
- Produces actionable recommendations split into product, sales process, and positioning improvements
- Optionally pulls deal data from HubSpot, Salesforce, or Pipedrive

## License

MIT
