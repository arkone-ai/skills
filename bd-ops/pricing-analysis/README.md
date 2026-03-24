# @arkone_ai/pricing-analysis

A [Claude Code](https://claude.ai/code) skill that researches competitor pricing pages and generates a competitive pricing comparison report with positioning map, gaps analysis, and recommendations.

## Install

```bash
npm install -g @arkone_ai/pricing-analysis
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill pricing-analysis
```

## Usage

In any Claude Code session:

```
/pricing-analysis
```

## What it does

- Searches for and fetches competitor pricing pages using WebSearch and WebFetch, extracting plan names, prices, features, limits, and free tier details
- Builds a pricing matrix, positioning map, and gaps analysis comparing your product against each competitor with confidence levels
- Saves a complete competitive pricing report to `./pricing-analysis-{date}.md`

## License

MIT
