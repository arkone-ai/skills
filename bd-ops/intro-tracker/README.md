# @arkone_ai/intro-tracker

A [Claude Code](https://claude.ai/code) skill that tracks warm introductions in a local CSV pipeline — no CRM needed.

## Install

```bash
npm install -g @arkone_ai/intro-tracker
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill intro-tracker
```

## Usage

In any Claude Code session:

```
/intro-tracker
```

## What it does

- Manages a local `./intro-pipeline.csv` tracker (creates if missing, appends/updates if exists)
- Commands: add intro, update intro status, show full pipeline, show pending intros, show conversion stats
- Tracks: target name/company/role, connector, intro type (investor/customer/partner/hire), status (requested → intro_made → meeting_scheduled → converted → declined)
- Analytics: total intros, conversion rate by type, avg time from request to meeting, top connectors, stale requests (>7 days no update)
- Fully local — no external APIs needed

## License

MIT
