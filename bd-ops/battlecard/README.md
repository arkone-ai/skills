# @arkone_ai/battlecard

A [Claude Code](https://claude.ai/code) skill that builds an internal competitive battlecard for your sales team.

## Install

```bash
npm install -g @arkone_ai/battlecard
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill battlecard
```

## Usage

In any Claude Code session:

```
/battlecard
```

## What it does

- Researches a competitor via web search — product, pricing, positioning, recent moves
- Produces a structured battlecard: strengths, weaknesses, talk tracks, objection handling, landmines
- Includes win stories and competitive differentiation points
- Outputs as branded PDF from a brand config file with Markdown fallback
- Saves to the current working directory

## License

MIT
