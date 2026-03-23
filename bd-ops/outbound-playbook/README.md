# @arkone_ai/outbound-playbook

A [Claude Code](https://claude.ai/code) skill that generates a complete outbound BD playbook with sequences, templates, cadence, and KPIs.

## Install

```bash
npm install -g @arkone_ai/outbound-playbook
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill outbound-playbook
```

## Usage

In any Claude Code session:

```
/outbound-playbook
```

## What it does

- Produces a full playbook: ICP persona cards, channel strategy, email sequences, LinkedIn templates
- Includes weekly cadence schedule, tooling recommendations by budget tier, and KPI dashboard template
- Generates 3-4 complete email sequences with subject lines, bodies, and timing
- Includes a 4-week ramp plan for new BD reps and an A/B testing plan
- Outputs as branded PDF (if brand config present) or markdown

## License

MIT
