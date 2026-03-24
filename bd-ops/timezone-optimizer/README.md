# @arkone_ai/timezone-optimizer

A [Claude Code](https://claude.ai/code) skill that finds the best meeting times for distributed teams across multiple timezones — no external API needed.

## Install

```bash
npm install -g @arkone_ai/timezone-optimizer
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill timezone-optimizer
```

## Usage

In any Claude Code session:

```
/timezone-optimizer
```

## What it does

- Parses attendee locations (e.g., "Alice in NYC, Bob in London, Chen in Singapore") and maps them to IANA timezones
- Finds overlapping business hours windows and ranks meeting slots by convenience score (% of attendees in business hours)
- Generates a ready-to-copy time announcement and saves options to `./timezone-options-{date}.md`

## License

MIT
