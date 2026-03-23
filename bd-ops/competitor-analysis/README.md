# @arkone_ai/competitor-analysis

A [Claude Code](https://claude.ai/code) skill that researches competitors and produces a structured comparison report with SWOT analysis.

## Install

```bash
npm install -g @arkone_ai/competitor-analysis
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill competitor-analysis
```

## Usage

In any Claude Code session:

```
/competitor-analysis
```

## What it does

- Researches each competitor via web search — product, pricing, positioning, market presence, recent news
- Builds a feature comparison matrix (your product vs each competitor) with checkmarks and gaps
- Produces a SWOT analysis per competitor (Strengths, Weaknesses, Opportunities for you, Threats they pose)
- Generates strategic recommendations on how to position against each competitor
- Saves a comprehensive report to the current working directory

## License

MIT
