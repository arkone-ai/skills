# @arkone_ai/pitch-practice

A [Claude Code](https://claude.ai/code) skill that simulates tough Q&A, scores your pitch, and delivers specific coaching feedback.

## Install

```bash
npm install -g @arkone_ai/pitch-practice
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill pitch-practice
```

## Usage

In any Claude Code session:

```
/pitch-practice
```

## What it does

- **Phase 1:** Scores your pitch on 6 dimensions (problem clarity, traction, market sizing, etc.) with a 2-sentence note per dimension
- **Phase 2:** Generates 10 tough audience-specific Q&A pairs (investor, enterprise, SMB, partner, press) with model answers and weak answer warnings, plus 3 curveball questions
- **Phase 3:** Coaching summary — top 3 strengths, top 3 gaps, 2-3 exact rewrite suggestions, one-line verdict
- Saves to `./pitch-practice-{date}.md`

## License

MIT
