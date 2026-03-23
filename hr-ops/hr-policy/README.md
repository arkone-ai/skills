# @arkone_ai/hr-policy

A [Claude Code](https://claude.ai/code) skill that drafts complete HR policy documents from a topic and key rules.

## Install

```bash
npm install -g @arkone_ai/hr-policy
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill hr-policy
```

## Usage

In any Claude Code session:

```
/hr-policy
```

## What it does

- Drafts a full HR policy document from a topic (PTO, remote work, expense, harassment, etc.) and key rules
- Includes standard sections: purpose, scope, definitions, policy statement, procedures, roles & responsibilities, exceptions, enforcement
- Applies company branding (logo, colors) from a brand config file
- Adds jurisdiction-appropriate compliance references and legal notices
- Outputs as PDF, DOCX, or Markdown

## License

MIT
