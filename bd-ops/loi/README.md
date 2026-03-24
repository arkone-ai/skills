# @arkone_ai/loi

A [Claude Code](https://claude.ai/code) skill that generates a branded Letter of Intent (LOI) — for partnership, acquisition, investment, or reseller arrangements — with key terms table, conditions precedent, and signature block, output as PDF or Markdown.

## Install

```bash
npm install -g @arkone_ai/loi
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill loi
```

## Usage

In any Claude Code session:

```
/loi
```

## What it does

- Drafts a complete LOI with deal overview, key terms table, conditions precedent, exclusivity, confidentiality, and binding/non-binding provisions
- Applies your brand config (logo, colors, footer) and generates a PDF via puppeteer, falling back to Markdown
- Saves to `./loi-{party-slug}-{date}.pdf` (or `.md` fallback), with a legal review reminder

## License

MIT
