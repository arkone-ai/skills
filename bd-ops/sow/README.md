# @arkone_ai/sow

A [Claude Code](https://claude.ai/code) skill that generates a branded Statement of Work document with deliverables, milestones, and payment terms.

## Install

```bash
npm install -g @arkone_ai/sow
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill sow
```

## Usage

In any Claude Code session:

```
/sow
```

## What it does

- Produces a full SOW: cover page, scope (in/out), deliverables table with acceptance criteria, milestones, payment schedule
- Includes assumptions, dependencies, change order process, terms & conditions, and signature blocks
- Applies company branding — logo, colors, fonts — from a brand config file
- Outputs as PDF (via Puppeteer), DOCX, or Markdown fallback
- Saves to the current working directory

## License

MIT
