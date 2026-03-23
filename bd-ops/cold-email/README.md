# @arkone_ai/cold-email

A [Claude Code](https://claude.ai/code) skill that generates and optionally sends personalized cold outreach emails.

## Install

```bash
npm install -g @arkone_ai/cold-email
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill cold-email
```

## Usage

In any Claude Code session:

```
/cold-email
```

## What it does

- Researches the prospect via web search to craft a personalized opening line
- Writes a concise cold email (under 120 words) with specific subject line, bridge, value prop, and single CTA
- Generates optional follow-up sequences (up to 4 touches with decreasing length)
- Sends via SendGrid, Resend, or AWS SES — or saves as draft if no email config
- CAN-SPAM compliant with opt-out line on every email

## License

MIT
