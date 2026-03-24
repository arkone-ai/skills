# @arkone_ai/event-scout

A [Claude Code](https://claude.ai/code) skill that researches and curates industry events matching your criteria, with relevance scores, speaking/sponsor details, and prioritized action items.

## Install

```bash
npm install -g @arkone_ai/event-scout
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill event-scout
```

## Usage

In any Claude Code session:

```
/event-scout
```

## What it does

- Searches for industry conferences, summits, trade shows, and meetups using WebSearch and WebFetch across multiple search angles
- Scores each event (1-5) for relevance to your industry, audience, region, and stage — with detailed profiles for high-priority events
- Saves a curated event list with action items (speaking deadlines, early booking) to `./event-scout-{date}.md`

## License

MIT
