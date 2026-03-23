# @arkone_ai/investor-brief

A [Claude Code](https://claude.ai/code) skill that researches an investor or VC firm and builds a structured brief for fundraising preparation.

## Install

```bash
npm install -g @arkone_ai/investor-brief
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill investor-brief
```

## Usage

In any Claude Code session:

```
/investor-brief
```

## What it does

- Researches the investor/firm via web search: fund overview (AUM, stage focus, check size), investment thesis, portfolio companies, partner bios, recent activity
- Identifies portfolio conflicts and potential synergies with your company
- Recommends which partner to pitch and why, based on their background and deal history
- Suggests warm intro paths through portfolio company contacts and mutual connections
- Generates tailored talking points based on the firm's published thesis
- Flags red flags (fund lifecycle, sector conflicts, recent underperformance)
- Saves to `./investor-brief-{firm-slug}-{date}.md`

## License

MIT
