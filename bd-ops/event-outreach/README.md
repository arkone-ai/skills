# @arkone_ai/event-outreach

A [Claude Code](https://claude.ai/code) skill that generates personalized email sequences for event attendees — pre-event meeting requests, post-event follow-ups, or speaker follow-up emails — with batch review before sending.

## Install

```bash
npm install -g @arkone_ai/event-outreach
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill event-outreach
```

## Usage

In any Claude Code session:

```
/event-outreach
```

## What it does

- Generates personalized emails for a list of event targets (pre-event, post-event, or speaker follow-up) with role-specific hooks, under 100 words, single CTA, and opt-out line
- Presents all emails in a batch review table before sending — send all, review one-by-one, or save without sending
- Sends via SendGrid / Resend / AWS SES if configured; saves to `./event-outreach-{event-slug}-{date}.md` regardless

## License

MIT
