# @arkone_ai/meeting-brief

A [Claude Code](https://claude.ai/code) skill that creates a pre-meeting briefing document with attendee research and talking points.

## Install

```bash
npm install -g @arkone_ai/meeting-brief
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill meeting-brief
```

## Usage

In any Claude Code session:

```
/meeting-brief
```

## What it does

- Researches the prospect company and each attendee via web search
- Produces a structured brief: company overview, attendee profiles, recent news, pain points
- Generates tailored talking points and meeting objectives
- Includes recommended questions and potential objections to prepare for
- Saves as branded PDF or Markdown to the current working directory

## License

MIT
