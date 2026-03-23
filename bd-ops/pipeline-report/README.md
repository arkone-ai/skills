# @arkone_ai/pipeline-report

A [Claude Code](https://claude.ai/code) skill that generates pipeline snapshot reports with forecasting, velocity metrics, and at-risk deal analysis.

## Install

```bash
npm install -g @arkone_ai/pipeline-report
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill pipeline-report
```

## Usage

In any Claude Code session:

```
/pipeline-report
```

## What it does

- Pulls pipeline data from HubSpot, Salesforce, or Pipedrive — or reads a local `./pipeline.csv`
- Analyzes deals by stage (count + value), weighted pipeline (value × stage probability), and forecast (committed / best case / pipeline)
- Calculates velocity: average days per stage, average deal cycle length
- Identifies stale deals (no activity in 14+ days) and at-risk deals (stalled, no next steps, champion left)
- Computes stage-to-stage conversion rates, new deals added, and deals lost with reasons
- Produces executive summary, pipeline-by-stage table, forecast, velocity, at-risk list, and rep comparison
- Saves to `./pipeline-report-{date}.md`

## License

MIT
