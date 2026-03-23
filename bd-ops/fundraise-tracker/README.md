# @arkone_ai/fundraise-tracker

A [Claude Code](https://claude.ai/code) skill that tracks your investor pipeline locally with CSV-based fundraise management — no CRM needed.

## Install

```bash
npm install -g @arkone_ai/fundraise-tracker
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill fundraise-tracker
```

## Usage

In any Claude Code session:

```
/fundraise-tracker
```

## What it does

- Manages an investor pipeline via local CSV — add, update, view, and analyze investor interactions
- Tracks per investor: firm, partner, stage (cold → term sheet → closed), signal strength, next steps
- Shows pipeline board, stale leads (no touch in 14+ days), and upcoming next actions
- Provides analytics: pipeline summary, velocity metrics, signal distribution, funnel conversion
- Supports bulk import from text notes or CSV

## License

MIT
