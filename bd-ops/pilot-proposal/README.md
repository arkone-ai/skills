# @arkone_ai/pilot-proposal

A [Claude Code](https://claude.ai/code) skill that generates branded lightweight pilot/POC proposal documents.

## Install

```bash
npm install -g @arkone_ai/pilot-proposal
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill pilot-proposal
```

## Usage

In any Claude Code session:

```
/pilot-proposal
```

## What it does

- Gathers prospect company, product/service being piloted, success criteria, and pilot duration
- Discovers brand config to apply your company's branding
- Generates a concise 3-5 page pilot proposal: overview, success criteria table, phased timeline (setup → execution → evaluation), scope, responsibilities, pricing and conversion terms, data & security, next steps, and signature block
- Keeps it lightweight — not a full SOW, just enough to get a pilot signed
- Outputs branded PDF via HTML→Puppeteer, PPTX via pptxgenjs, or fallback Markdown
- Saves to `./pilot-proposal-{prospect-slug}-{date}.pdf`

## License

MIT
