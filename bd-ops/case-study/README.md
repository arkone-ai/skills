# @arkone_ai/case-study

A [Claude Code](https://claude.ai/code) skill that generates a branded customer case study document.

## Install

```bash
npm install -g @arkone_ai/case-study
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill case-study
```

## Usage

In any Claude Code session:

```
/case-study
```

## What it does

- Creates a professional case study from client challenge, solution, and results
- Follows the standard arc: situation, approach, outcome with pull quotes and key metrics
- Applies company branding — logo, colors, fonts — from a brand config file
- Outputs as PDF or PPTX with Markdown fallback
- Saves to the current working directory

## License

MIT
