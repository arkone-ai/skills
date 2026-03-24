# @arkone_ai/proposal-tracker

A [Claude Code](https://claude.ai/code) skill that checks signing status of all tracked e-sign documents and posts status change alerts to Slack or Teams.

## Install

```bash
npm install -g @arkone_ai/proposal-tracker
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill proposal-tracker
```

## Usage

In any Claude Code session:

```
/proposal-tracker
```

## What it does

- Polls DocuSign, HelloSign, or PandaDoc for current signing status of all envelopes tracked in `./esign-log.md`
- Displays a status board with per-signer status and flags stale envelopes (open >7 days)
- Posts status change alerts (signed, declined, completed) to Slack or Teams and saves a report to `./proposal-tracker-{date}.md`

## License

MIT
