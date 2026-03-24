# @arkone_ai/expansion-playbook

A [Claude Code](https://claude.ai/code) skill that generates a comprehensive market expansion strategy document with web research, competitive analysis, GTM plan, and risk register.

## Install

```bash
npm install -g @arkone_ai/expansion-playbook
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill expansion-playbook
```

## Usage

In any Claude Code session:

```
/expansion-playbook
```

## What it does

- Researches the target market using web search (market size, competitors, regulatory requirements, hiring landscape, buying culture)
- Generates a full expansion playbook: market assessment, entry strategy, local partner map, phased GTM plan, regulatory overview, resource plan, and risk register
- Saves the complete document to `./expansion-playbook-{target-market}-{date}.md`

## License

MIT
