# @arkone_ai/follow-up-sequence

A [Claude Code](https://claude.ai/code) skill that generates a multi-touch follow-up email sequence with optional sending.

## Install

```bash
npm install -g @arkone_ai/follow-up-sequence
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill follow-up-sequence
```

## Usage

In any Claude Code session:

```
/follow-up-sequence
```

## What it does

- Creates a 4-touch email sequence with varied angles: value prop, social proof, resource share, breakup
- Each successive email is shorter (120 → 90 → 70 → 50 words) with customizable timing
- Sends via SendGrid, Resend, or AWS SES — or saves as draft if no email config
- CAN-SPAM compliant with opt-out line on every touch
- Saves the full sequence as markdown to the current working directory

## License

MIT
