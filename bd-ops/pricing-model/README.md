# @arkone_ai/pricing-model

A [Claude Code](https://claude.ai/code) skill that recommends a pricing strategy with model evaluation, tier architecture, and sensitivity analysis.

## Install

```bash
npm install -g @arkone_ai/pricing-model
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill pricing-model
```

## Usage

In any Claude Code session:

```
/pricing-model
```

## What it does

- Evaluates 6 pricing model types (per seat, usage-based, tiered, outcome-based, freemium, enterprise) with fit scores for your product
- Recommends a model and designs a 3-tier pricing architecture with price math (COGS → minimum price)
- Generates a 3×3 sensitivity analysis grid (price × volume) and annual ARR projections
- Defines a discounting policy and go-to-market launch pricing strategy
- Saves to `./pricing-model-{date}.md`

## License

MIT
