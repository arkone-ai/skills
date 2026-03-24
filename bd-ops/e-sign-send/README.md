# @arkone_ai/e-sign-send

A [Claude Code](https://claude.ai/code) skill that sends a document for e-signature via DocuSign, HelloSign (Dropbox Sign), or PandaDoc with configurable signing order and expiration.

## Install

```bash
npm install -g @arkone_ai/e-sign-send
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill e-sign-send
```

## Usage

In any Claude Code session:

```
/e-sign-send
```

## What it does

- Sends any PDF for e-signature via DocuSign, HelloSign, or PandaDoc — supports multiple signers, sequential or parallel signing order, CC recipients, and configurable expiration
- Shows a confirmation preview before sending and logs each envelope to `./esign-log.md`
- Pairs with `/proposal-tracker` to monitor signing status

## License

MIT
