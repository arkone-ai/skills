# @arkone_ai/nurture-email

A [Claude Code](https://claude.ai/code) skill that crafts value-first nurture emails to re-engage cold or stalled prospects.

## Install

```bash
npm install -g @arkone_ai/nurture-email
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill nurture-email
```

## Usage

In any Claude Code session:

```
/nurture-email
```

## What it does

- Gathers prospect details, relationship stage (went cold, post-demo no response, lost deal re-engage, post-event follow-up), and content to share
- Researches the prospect's recent company news to personalize the connection
- Crafts a value-first email under 80 words: leads with the content/insight, not a pitch
- Subject line references the shared content, not your product
- Includes optional soft CTA and mandatory opt-out line
- Suggests optimal send timing based on the relationship stage
- Optionally sends via SendGrid, Resend, or AWS SES
- Saves to `./nurture-email-{prospect}-{date}.md`

## License

MIT
