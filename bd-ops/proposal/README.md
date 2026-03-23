# @arkone_ai/proposal

A [Claude Code](https://claude.ai/code) skill that generates a branded commercial proposal with scope, pricing, timeline, and terms.

## Install

```bash
npm install -g @arkone_ai/proposal
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill proposal
```

## Usage

In any Claude Code session:

```
/proposal
```

## What it does

- Drafts a full commercial proposal — executive summary, scope, deliverables, pricing table, timeline, terms
- Applies company branding from a brand config file (logo, colors, fonts)
- Supports PDF (via Puppeteer) and DOCX output with Markdown fallback
- Optionally emails the proposal to the client via SendGrid, Resend, or SES
- Saves the proposal to the current working directory

## License

MIT
