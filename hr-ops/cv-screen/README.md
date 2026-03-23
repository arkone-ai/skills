# @arkone_ai/cv-screen

A [Claude Code](https://claude.ai/code) skill that screens a candidate's CV/resume against a job description and produces a structured fit analysis.

## Install

```bash
npm install -g @arkone_ai/cv-screen
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill cv-screen
```

## Usage

In any Claude Code session:

```
/cv-screen
```

## What it does

- Reads a CV (PDF, DOCX, image, or text) and a job description
- Scores the candidate across 5 categories: skills match, experience, education, career trajectory, and role alignment
- Detects red flags (job hopping, gaps, overqualification) neutrally as interview discussion points
- Produces a structured report with overall score, recommendation (advance/hold/pass), and suggested interview focus areas

## License

MIT
