# @arkone_ai/daily-pipeline-digest

A [Claude Code](https://claude.ai/code) skill that generates a structured daily BD pipeline digest and posts it to Slack, Teams, or email.

## Install

```bash
npm install -g @arkone_ai/daily-pipeline-digest
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill daily-pipeline-digest
```

## Usage

In any Claude Code session:

```
/daily-pipeline-digest
```

## What it does

- Pulls yesterday's activity, today's schedule, at-risk alerts, and pipeline snapshot from HubSpot, Salesforce, or Pipedrive
- Posts a formatted digest to Slack (Block Kit), Teams (Adaptive Card), or email — with top 3 auto-derived action items
- Saves a running log to `./pipeline-digest-{date}.md`

## License

MIT
