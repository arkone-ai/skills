---
name: nda
description: Generate a branded Non-Disclosure Agreement (NDA) as a PDF or Markdown document. Triggers on phrases like "create NDA", "generate NDA", "draft non-disclosure agreement", "NDA template", "confidentiality agreement".
license: MIT
compatibility: Designed for Claude Code
---

# /nda

Generate a professional, branded NDA document — mutual or one-way — with cover page, full clause structure, and signature block. Output as PDF (via puppeteer) or Markdown fallback.

> ⚠ **Legal disclaimer:** This skill generates an NDA template for convenience. It is not legal advice. Have this document reviewed by qualified legal counsel before execution.

## Step 1 — Gather Inputs

Ask the user for the following before proceeding.

**Required:**
- Party A: full legal name and address (the disclosing or your company)
- Party B: full legal name and address (the receiving party)
- Purpose of disclosure (e.g., "Exploring a potential technology partnership")
- Agreement type: **mutual** (both parties share confidential info) or **one-way** (only Party A discloses)

**Optional (ask, don't block on):**
- Duration (default: 2 years from signing date)
- Jurisdiction / governing law (default: ask user their state/country; fall back to "the laws of [User's jurisdiction]")
- Specific exclusions from confidential information (beyond standard carve-outs)
- Custom definition of confidential information (if narrower or broader than standard)

## Step 2 — Brand Config Discovery

Check for existing brand configuration in this order:

1. **User-provided path** — if the user specifies a brand config file, use it
2. **Project-level** — `./brand-config.json` in current working directory
3. **Global config** — `~/.claude/brand-config.json`
4. **Ask the user** — if no config found, ask for the details below

Brand config format:
```json
{
  "company_name": "Acme Corp",
  "logo_path": "/path/to/logo.png",
  "primary_color": "#1a73e8",
  "secondary_color": "#174ea6",
  "accent_color": "#34a853",
  "font": "Inter",
  "footer_text": "Confidential — Acme Corp",
  "website": "https://acme.com"
}
```

If no config exists, ask:

| Question | Required | Default |
|---|---|---|
| Company name | Yes | — |
| Logo file path (PNG/SVG) | No | Generate without logo |
| Primary brand color (hex) | No | `#1a73e8` |
| Footer text | No | `Confidential — {company_name}` |

After collecting, offer to save to `~/.claude/brand-config.json`. Always ask permission before writing.

Apply brand assets: logo on cover page and footer; primary color for headings; footer text on every page.

## Step 3 — Generate the NDA Document

Build the NDA with these sections in order:

### Cover Page
- Title: "Non-Disclosure Agreement" (or "Mutual Non-Disclosure Agreement" if mutual)
- Company logo (if available), centered or top-left
- Parties: "Between [Party A name] and [Party B name]"
- Effective date: "[Effective Date]" (leave as placeholder for signing)
- Footer: company footer text

### Section 1 — Recitals
- State that the parties wish to explore [purpose of disclosure]
- Reference the agreement type (mutual or one-way)
- One short paragraph, plain language

### Section 2 — Definition of Confidential Information
- Standard definition: all non-public information disclosed in connection with [purpose]
- If custom definition provided by user: use that instead
- Include standard carve-outs (unless user specified custom exclusions):
  - Information already public or becomes public through no fault of receiving party
  - Information already known to receiving party before disclosure
  - Information independently developed by receiving party
  - Information received from a third party without restriction

### Section 3 — Obligations of Receiving Party
- Use the disclosed information only for [purpose of disclosure]
- Maintain strict confidentiality; apply at least the same care as for own confidential info (no less than reasonable care)
- Disclose only to employees/agents who need to know, and only under a duty of confidentiality
- Not to copy, reproduce, or reverse engineer

### Section 4 — Exclusions from Confidentiality
- List the standard carve-outs from Section 2 again as obligations exclusions
- Required disclosure by law or court order: notify the disclosing party promptly if required to disclose

### Section 5 — Term and Termination
- Agreement term: [duration] from effective date (use user-provided duration or default 2 years)
- Either party may terminate with [30] days written notice
- Confidentiality obligations survive termination for [duration] years after the effective date

### Section 6 — Remedies
- Acknowledge that breach would cause irreparable harm for which monetary damages may be insufficient
- Either party shall be entitled to seek equitable relief (injunction) without posting bond
- This section is binding

### Section 7 — Miscellaneous
- **Governing law:** laws of [jurisdiction] (use user-provided or ask)
- **Entire agreement:** this Agreement constitutes the entire agreement between the parties regarding its subject matter
- **Amendment:** any amendments must be in writing and signed by both parties
- **Severability:** if any provision is held unenforceable, remainder of Agreement remains in effect
- **Counterparts:** may be signed in counterparts; electronic signatures are valid

### Signature Block
Two signature columns — one for each party:

```
Party A: ________________________    Party B: ________________________
Name:    ________________________    Name:    ________________________
Title:   ________________________    Title:   ________________________
Date:    ________________________    Date:    ________________________
```

## Step 4 — Generate Output

### Primary: HTML → PDF via puppeteer

Build an HTML file with inline CSS using brand colors. Generate PDF:

```bash
node -e "
const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(require('fs').readFileSync('/tmp/nda.html', 'utf8'));
  await page.pdf({ path: './nda-{party-b-slug}-$(date +%Y-%m-%d).pdf', format: 'A4', printBackground: true, margin: { top: '20mm', bottom: '20mm', left: '25mm', right: '25mm' } });
  await browser.close();
})();
"
```

Party B slug = Party B name lowercased, spaces replaced with hyphens, special chars removed.

### Fallback: Markdown

If puppeteer fails or is unavailable, output the full NDA as a Markdown file with proper headings and signature block table.

Save to `./nda-{party-b-slug}-{date}.md`

## Step 5 — Save and Confirm

Save the output to:
- PDF: `./nda-{party-b-slug}-{date}.pdf`
- Markdown fallback: `./nda-{party-b-slug}-{date}.md`

Confirm to the user:
- File path and format
- Agreement type (mutual / one-way)
- Parties and duration
- Repeat the legal disclaimer: **This is a template — have it reviewed by legal counsel before signing.**

## Error Handling

| Error | Action |
|---|---|
| Party name or address missing | Ask: "Please provide the full legal name and address for both parties." |
| Agreement type not specified | Ask: "Should this be a mutual NDA (both parties share info) or one-way (only you disclose)?" |
| Jurisdiction not provided | Ask: "What state or country should govern this agreement?" — accept any answer |
| puppeteer not found | Offer to install, or fall back to Markdown |
| Logo file not found | Skip logo, note in output |
| Duration unclear | Default to 2 years; note the default in the output |
