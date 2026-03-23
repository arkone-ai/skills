# @arkone_ai/contract-redline

A [Claude Code](https://claude.ai/code) skill that analyzes contracts clause-by-clause and produces a redline report with risk ratings and suggested counter-language.

## Install

```bash
npm install -g @arkone_ai/contract-redline
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill contract-redline
```

## Usage

In any Claude Code session:

```
/contract-redline
```

## What it does

- Reads their contract document (PDF/DOCX/TXT) and your standard terms
- Compares clause-by-clause: flags deviations as favorable, neutral, unfavorable, or unacceptable
- Risk-rates each clause (low/medium/high/critical)
- Covers key areas: liability cap, indemnification, IP ownership, termination, payment terms, warranty, confidentiality, non-compete, dispute resolution, data protection, insurance, force majeure
- Suggests specific counter-language for unfavorable and unacceptable clauses
- Produces executive summary, clause comparison table, critical issues list, negotiation priorities, and counter-language
- Saves to `./contract-redline-{date}.md`

## License

MIT
