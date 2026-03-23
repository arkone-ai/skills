# @arkone_ai/icp-builder

A [Claude Code](https://claude.ai/code) skill that builds an Ideal Customer Profile from customer data with a scoring rubric.

## Install

```bash
npm install -g @arkone_ai/icp-builder
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill icp-builder
```

## Usage

In any Claude Code session:

```
/icp-builder
```

## What it does

- Analyzes existing customers (CSV or text descriptions) to find patterns across firmographics, technographics, and buying signals
- Researches each customer company via web search to fill in missing data
- Produces a complete ICP: firmographic profile, technographic profile, buying signals, key personas, negative signals
- Includes a 0-100 scoring rubric to rate any prospect against the ICP
- Outputs as branded PDF (if brand config present) or markdown

## License

MIT
