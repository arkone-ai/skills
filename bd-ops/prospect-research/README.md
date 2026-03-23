# @arkone_ai/prospect-research

A [Claude Code](https://claude.ai/code) skill that researches a prospect company and builds a structured dossier for BD outreach.

## Install

```bash
npm install -g @arkone_ai/prospect-research
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill prospect-research
```

## Usage

In any Claude Code session:

```
/prospect-research
```

## What it does

- Researches a company via web search — overview, funding, size, tech stack, recent news
- Identifies key decision-makers with titles, backgrounds, and LinkedIn profiles
- Infers pain points from job postings, reviews, and industry trends
- Maps your product to the prospect's needs with tailored conversation starters
- Saves a structured markdown dossier to the current directory

## License

MIT
