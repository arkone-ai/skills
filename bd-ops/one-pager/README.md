# @arkone_ai/one-pager

A [Claude Code](https://claude.ai/code) skill that produces a branded single-page company or product overview as PDF.

## Install

```bash
npm install -g @arkone_ai/one-pager
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill one-pager
```

## Usage

In any Claude Code session:

```
/one-pager
```

## What it does

- Creates a polished one-page overview for conferences, email attachments, or leave-behinds
- Applies company branding — logo, colors, fonts — from a brand config file
- Structures content as: headline, problem, solution, key metrics, social proof, CTA
- Outputs as PDF (via Puppeteer) or Markdown fallback
- Saves to the current working directory

## License

MIT
