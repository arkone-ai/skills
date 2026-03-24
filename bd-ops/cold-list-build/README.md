# @arkone_ai/cold-list-build

A [Claude Code](https://claude.ai/code) skill that builds a scored prospect list from your ICP criteria using multi-angle web research — output as CSV and Markdown summary.

## Install

```bash
npm install -g @arkone_ai/cold-list-build
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill cold-list-build
```

## Usage

In any Claude Code session:

```
/cold-list-build
```

## What it does

- Searches for companies matching your ICP across 5 angles (direct search, platform listings, growth signals, curated lists, investor portfolios) and deduplicates results
- Scores each company 0-10 against your ICP criteria (industry, size, geography, keywords, growth signals) and only includes companies scoring ≥6
- Saves to `./prospect-list-{date}.csv` (structured data) and `./prospect-list-{date}.md` (summary table)

## License

MIT
