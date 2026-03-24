# @arkone_ai/follow-up-memo

A [Claude Code](https://claude.ai/code) skill that generates a branded post-meeting follow-up memo from raw meeting notes — with attendees, discussion highlights, decisions, a scannable action items table, and next steps.

## Install

```bash
npm install -g @arkone_ai/follow-up-memo
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill follow-up-memo
```

## Usage

In any Claude Code session:

```
/follow-up-memo
```

## What it does

- Parses raw meeting notes to extract discussion topics, decisions, and action items — structuring them into a professional memo with a scannable action table (action → owner → due date → priority)
- Generates a branded PDF via puppeteer (with logo, colors, footer), falling back to DOCX or Markdown; optionally sends to all attendees via email
- Saves to `./follow-up-memo-{meeting-slug}-{date}.pdf` (or `.docx` / `.md` fallback)

## License

MIT
