# @arkone_ai/quarterly-review

A [Claude Code](https://claude.ai/code) skill that generates a branded Quarterly Business Review (QBR) deck with pipeline performance, wins/losses, metrics dashboard, and next quarter planning.

## Install

```bash
npm install -g @arkone_ai/quarterly-review
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill quarterly-review
```

## Usage

In any Claude Code session:

```
/quarterly-review
```

## What it does

- Builds a complete QBR deck (cover, exec summary, pipeline health, wins, losses, metrics, product feedback, next quarter plan) from your pipeline data and targets
- Generates PPTX via pptxgenjs (primary), HTML→PDF via puppeteer (fallback), or Markdown (final fallback) with full brand config applied
- Saves to `./qbr-{quarter-slug}-{date}.pptx` (or `.pdf` / `.md` fallback)

## License

MIT
