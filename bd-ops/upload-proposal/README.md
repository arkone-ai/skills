# @arkone_ai/upload-proposal

A [Claude Code](https://claude.ai/code) skill that uploads proposals and BD documents to Google Drive, SharePoint, or Dropbox with auto-versioning and optional CRM deal linking.

## Install

```bash
npm install -g @arkone_ai/upload-proposal
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill upload-proposal
```

## Usage

In any Claude Code session:

```
/upload-proposal
```

## What it does

- Finds or creates a deal folder by company name in Google Drive, SharePoint, or Dropbox — auto-versions files if a duplicate exists
- Returns a shareable view-only link and optionally attaches it to the matching CRM deal as a note
- Saves an upload log to `./upload-log.md`

## License

MIT
