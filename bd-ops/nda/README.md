# @arkone_ai/nda

A [Claude Code](https://claude.ai/code) skill that generates a branded Non-Disclosure Agreement (NDA) — mutual or one-way — with full clause structure and signature block, output as PDF or Markdown.

## Install

```bash
npm install -g @arkone_ai/nda
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill nda
```

## Usage

In any Claude Code session:

```
/nda
```

## What it does

- Drafts a complete NDA (mutual or one-way) with recitals, confidentiality obligations, exclusions, term, remedies, and signature block
- Applies your brand config (logo, colors, footer) and generates a PDF via puppeteer, falling back to Markdown
- Saves to `./nda-{party-b-slug}-{date}.pdf` (or `.md` fallback), with a legal review reminder

## License

MIT
