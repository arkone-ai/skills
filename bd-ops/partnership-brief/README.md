# @arkone_ai/partnership-brief

A [Claude Code](https://claude.ai/code) skill that generates branded partnership proposal documents.

## Install

```bash
npm install -g @arkone_ai/partnership-brief
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill partnership-brief
```

## Usage

In any Claude Code session:

```
/partnership-brief
```

## What it does

- Gathers partner company details, joint value proposition, co-marketing ideas, and revenue model
- Discovers brand config (local or global) to apply your company's branding
- Generates a structured partnership proposal: cover page, strategic rationale, mutual benefits table, integration architecture, co-marketing plan, revenue model (referral/resale/co-sell), go-to-market timeline, pilot proposal, and next steps
- Outputs branded PDF via HTML→Puppeteer, PPTX via pptxgenjs, or fallback Markdown
- Saves to `./partnership-brief-{partner-slug}-{date}.pdf`

## License

MIT
