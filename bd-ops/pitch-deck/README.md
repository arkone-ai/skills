# @arkone_ai/pitch-deck

A [Claude Code](https://claude.ai/code) skill that generates a branded pitch deck for investors, partners, or customers.

## Install

```bash
npm install -g @arkone_ai/pitch-deck
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill pitch-deck
```

## Usage

In any Claude Code session:

```
/pitch-deck
```

## What it does

- Produces a full pitch deck with standard flow: problem, solution, traction, market, team, ask
- Applies company branding — logo, colors, fonts — from a brand config file
- Outputs as PPTX (via pptxgenjs), HTML-to-PDF (via Puppeteer), or Marp-compatible Markdown
- Adapts slide count based on available data — skips sections with no content
- Saves the deck to the current working directory

## License

MIT
