# @arkone_ai/cv-batch-screen

A [Claude Code](https://claude.ai/code) skill that screens multiple candidate CVs against a job description, ranks them, and produces a comparison report.

## Install

```bash
npm install -g @arkone_ai/cv-batch-screen
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill cv-batch-screen
```

## Usage

In any Claude Code session:

```
/cv-batch-screen
```

## What it does

- Accepts a folder of CVs (PDF, DOCX, images) and a job description
- Scores each candidate across 5 categories with the same rubric as `/cv-screen`
- Ranks all candidates and categorizes as Advance, Hold, or Pass
- Produces a comparison table with per-candidate profiles for top candidates
- Supports export as Markdown, CSV, JSON, or branded PDF

## License

MIT
