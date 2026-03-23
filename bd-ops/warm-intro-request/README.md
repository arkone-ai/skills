# @arkone_ai/warm-intro-request

A [Claude Code](https://claude.ai/code) skill that crafts warm introduction request emails — a connector email and a forwardable blurb.

## Install

```bash
npm install -g @arkone_ai/warm-intro-request
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill warm-intro-request
```

## Usage

In any Claude Code session:

```
/warm-intro-request
```

## What it does

- Gathers target person, mutual connection (connector), and context for why you want the intro
- Crafts a connector email (under 100 words): brief, respectful, easy to say no, with forwardable blurb below the fold
- Crafts a forwardable blurb (under 80 words): who you are, what you do, why the target cares, specific ask
- Optionally sends via SendGrid, Resend, or AWS SES
- Follows warm intro etiquette: no pressure, no guilt, includes opt-out line
- Saves both emails to `./warm-intro-request-{target}-{date}.md`

## License

MIT
