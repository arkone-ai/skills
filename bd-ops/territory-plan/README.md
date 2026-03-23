# @arkone_ai/territory-plan

A [Claude Code](https://claude.ai/code) skill that analyzes target accounts and generates balanced territory assignments for sales reps.

## Install

```bash
npm install -g @arkone_ai/territory-plan
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill territory-plan
```

## Usage

In any Claude Code session:

```
/territory-plan
```

## What it does

- Parses a CSV of target accounts (company name, size, industry, location)
- Enriches thin data via web search (company size, industry, HQ location)
- Segments accounts by geography, vertical/industry, size tier (enterprise/mid-market/SMB), and estimated deal size
- Balances territories across reps for roughly equal revenue potential, minimal timezone spread, and vertical expertise grouping
- Produces territory assignment map (rep → accounts), summary stats per territory, coverage gap analysis, and top-5 focus accounts per rep
- Saves to `./territory-plan-{date}.md`

## License

MIT
