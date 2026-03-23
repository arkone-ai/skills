# @arkone_ai/offer-letter

A [Claude Code](https://claude.ai/code) skill that generates branded offer letters as PDF/DOCX and optionally emails them to candidates.

## Install

```bash
npm install -g @arkone_ai/offer-letter
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill offer-letter
```

## Usage

In any Claude Code session:

```
/offer-letter
```

## What it does

- Generates a professional offer letter from candidate details (name, role, comp, start date)
- Applies company branding — logo, colors, fonts — from a brand config file or reference document
- Supports regional templates (US, EU, APAC) and employment types (FTE, contractor)
- Converts to PDF via Puppeteer/wkhtmltopdf or saves as DOCX
- Optionally emails the offer to the candidate via SendGrid, Resend, or SES

## License

MIT
