# @arkone_ai/lead-enrich

A [Claude Code](https://claude.ai/code) skill that enriches a CSV lead list with company data, funding, tech stack, and LinkedIn profiles via web research.

## Install

```bash
npm install -g @arkone_ai/lead-enrich
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill lead-enrich
```

## Usage

In any Claude Code session:

```
/lead-enrich
```

## What it does

- Reads a CSV with leads (name + company or email) and researches each via web search
- Adds columns: company size, industry, funding stage, HQ, tech stack, LinkedIn URL, estimated revenue, recent news
- Includes confidence scores per field (high/medium/low based on source quality)
- Rate-limits lookups and processes in batches to avoid overwhelming search
- Outputs enriched CSV plus a summary report with stats and low-confidence flags

## License

MIT
