# @arkone_ai/schedule-meeting

A [Claude Code](https://claude.ai/code) skill that drafts a professional meeting invite with agenda, proposes time slots in the prospect's timezone, and optionally books via cal.com, Google Calendar, or Outlook.

## Install

```bash
npm install -g @arkone_ai/schedule-meeting
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill schedule-meeting
```

## Usage

In any Claude Code session:

```
/schedule-meeting
```

## What it does

- Generates a meeting invite with a formatted subject line (`YourCo <> TheirCo — Meeting Type`), purpose-specific agenda, and proposed time slots converted to the prospect's timezone
- Optionally books the meeting via cal.com, Google Calendar, or Outlook API; generates a confirmation email to send to the prospect
- Saves to `./meeting-request-{prospect-slug}-{date}.md` with subject, agenda, time slots, and email draft

## License

MIT
