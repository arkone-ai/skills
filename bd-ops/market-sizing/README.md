# @arkone_ai/market-sizing

A [Claude Code](https://claude.ai/code) skill that estimates TAM, SAM, and SOM for a market using top-down and bottom-up approaches.

## Install

```bash
npm install -g @arkone_ai/market-sizing
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill market-sizing
```

## Usage

In any Claude Code session:

```
/market-sizing
```

## What it does

- Researches market data via web search — industry reports, company counts, spending data, growth rates
- Produces both top-down (total market → your slice) and bottom-up (customers × price × frequency) estimates
- Includes sensitivity analysis with conservative, base, and optimistic scenarios
- Documents every assumption and cites sources for all data points
- Saves a structured report with reconciliation of both approaches

## License

MIT
