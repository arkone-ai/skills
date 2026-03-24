# @arkone_ai/schedule-demo

A [Claude Code](https://claude.ai/code) skill that schedules a product demo with calendar booking, AE+SE pairing, and a pre-demo prep checklist.

## Install

```bash
npm install -g @arkone_ai/schedule-demo
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill schedule-demo
```

## Usage

In any Claude Code session:

```
/schedule-demo
```

## What it does

- Drafts a tailored demo invite with agenda, time slots converted to prospect timezone, and demo environment link
- Optionally books via cal.com, Google Calendar, or Outlook — with AE + SE pairing and joint availability check
- Generates a pre-demo prep checklist for the seller and saves everything to `./demo-request-{prospect-slug}-{date}.md`

## License

MIT
