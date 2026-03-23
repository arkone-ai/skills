# @arkone_ai/sales-deck

A [Claude Code](https://claude.ai/code) skill that generates a branded customer-facing sales presentation tailored to a specific prospect.

## Install

```bash
npm install -g @arkone_ai/sales-deck
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill sales-deck
```

## Usage

In any Claude Code session:

```
/sales-deck
```

## What it does

- Produces a full sales deck: pain points, solution, demo flow, use cases, pricing, case studies, next steps
- Tailors messaging to a specific prospect or persona using research context
- Applies company branding — logo, colors, fonts — from a brand config file
- Outputs as PPTX (via pptxgenjs) or HTML-to-PDF with Markdown fallback
- Saves to the current working directory

## License

MIT
