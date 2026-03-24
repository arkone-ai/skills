# @arkone_ai/channel-partner-plan

A [Claude Code](https://claude.ai/code) skill that generates a comprehensive branded channel partner program document.

## Install

```bash
npm install -g @arkone_ai/channel-partner-plan
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill channel-partner-plan
```

## Usage

In any Claude Code session:

```
/channel-partner-plan
```

## What it does

- Generates a full partner program document: overview, partner profiles, tier structure (Silver/Gold/Platinum), revenue model, onboarding steps, enablement package, co-marketing, and rules of engagement
- Applies brand config (colors, logo, footer) from `brand-config.json` or interactive setup
- Outputs as PDF via puppeteer (fallback: Markdown)
- Saves to `./channel-partner-plan-{date}.pdf`

## License

MIT
