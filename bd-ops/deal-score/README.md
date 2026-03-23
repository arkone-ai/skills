# @arkone_ai/deal-score

A [Claude Code](https://claude.ai/code) skill that scores a deal on MEDDIC/BANT criteria and identifies gaps to address.

## Install

```bash
npm install -g @arkone_ai/deal-score
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill deal-score
```

## Usage

In any Claude Code session:

```
/deal-score
```

## What it does

- Scores deals across 6 MEDDIC dimensions (Metrics, Economic Buyer, Decision Criteria/Process, Pain, Champion) plus Budget and Timeline
- Produces an overall 0-100 score with health label (Strong, Moderate, At Risk, Weak)
- Generates a prioritized gap analysis with specific actions to advance the deal
- Optionally pulls deal data from HubSpot, Salesforce, or Pipedrive and pushes results back
- Saves a detailed report to the current working directory

## License

MIT
