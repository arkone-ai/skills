# @arkone_ai/pricing-sheet

A [Claude Code](https://claude.ai/code) skill that generates a branded pricing comparison sheet with tier tables, feature checkmarks, add-ons, FAQ, and CTA — output as PDF or Markdown.

## Install

```bash
npm install -g @arkone_ai/pricing-sheet
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill pricing-sheet
```

## Usage

In any Claude Code session:

```
/pricing-sheet
```

## What it does

- Builds a tier comparison table with ✓/— feature availability, pricing, and a "Most Popular" badge
- Generates a branded PDF via puppeteer (with logo, brand colors, and footer), falling back to a Markdown table
- Saves to `./pricing-sheet-{date}.pdf` (or `.md` fallback)

## License

MIT
