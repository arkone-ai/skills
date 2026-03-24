# @arkone_ai/partner-scout

A [Claude Code](https://claude.ai/code) skill that researches potential business partners matching your criteria, scores each for partnership fit, and generates a prioritized shortlist with personalized outreach openers.

## Install

```bash
npm install -g @arkone_ai/partner-scout
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill partner-scout
```

## Usage

In any Claude Code session:

```
/partner-scout
```

## What it does

- Searches for partner candidates across marketplace listings, conference sponsors, ecosystem pages, and direct searches — gathering company details and synergy notes for each
- Scores each candidate 1-5 on customer overlap, complementarity, reach, engagement capacity, and strategic timing
- Generates detailed profiles for top partners (score 4-5) and personalized 3-sentence outreach openers for the top 5; saves to `./partner-scout-{date}.md`

## License

MIT
