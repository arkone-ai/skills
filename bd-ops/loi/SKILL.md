---
name: loi
description: Generate a branded Letter of Intent (LOI) document as PDF or Markdown. Triggers on phrases like "create LOI", "draft letter of intent", "LOI for partnership", "LOI for acquisition", "generate LOI", "letter of intent template".
license: MIT
compatibility: Designed for Claude Code
---

# /loi

Generate a professional, branded Letter of Intent (LOI) for partnership, acquisition, investment, or reseller arrangements — with deal overview, key terms table, conditions precedent, and signature block. Output as PDF (via puppeteer) or Markdown fallback.

> ⚠ **Legal disclaimer:** This skill generates an LOI template for convenience. It is not legal advice. Have this document reviewed by qualified legal counsel before execution.

## Step 1 — Gather Inputs

Ask the user for the following. Collect all required fields before proceeding.

**Required:**
- Type of LOI: `partnership` / `acquisition` / `investment` / `reseller`
- Your company name
- Other party's name
- Deal overview (1-3 sentences describing what is being agreed in principle)

**Optional (ask, don't block on):**
- Deal value or consideration (amount or "TBD")
- Key conditions precedent (e.g., due diligence completion, board approval, regulatory clearance)
- Exclusivity period (e.g., "60 days from signing") — if provided, the exclusivity clause is BINDING
- Due diligence period (e.g., "30 days")
- Target closing date
- Jurisdiction / governing law (default: ask user their state/country)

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

After collecting, offer to save to `~/.claude/brand-config.json`. Always ask permission before writing config files.

Apply brand: logo on cover; primary color for headings and horizontal rules; footer text on every page.

## Step 3 — Generate the LOI Document

Build the LOI with these sections in order:

### Cover Page
- Title: "Letter of Intent — [LOI type capitalized]" (e.g., "Letter of Intent — Strategic Partnership")
- Company logo (if available), centered or top-left
- "Between [Your company] and [Other party]"
- Effective Date: "[Effective Date]" (leave as placeholder for signing)
- Footer text

### Section 1 — Introduction
- State the purpose: the parties wish to explore and document their intent to complete the proposed [LOI type] described in this Letter
- Clarify non-binding nature: "This LOI is intended to be non-binding except where specifically noted as binding below"
- One concise paragraph

### Section 2 — Deal Overview
- Paragraph describing the proposed arrangement using the user-provided deal overview
- Include key commercial rationale (why this makes sense for both parties)
- 2-3 short paragraphs, plain language

### Section 3 — Key Terms Table

| Term | Proposed Value |
|---|---|
| Arrangement type | [LOI type] |
| Consideration / Deal value | [value or TBD] |
| Exclusivity period | [period or N/A] |
| Due diligence period | [period or N/A] |
| Target closing date | [date or TBD] |
| Governing law | [jurisdiction] |

### Section 4 — Conditions Precedent
Numbered list of conditions that must be satisfied before the transaction closes:
1. Completion of satisfactory due diligence by both parties
2. Negotiation and execution of definitive agreements acceptable to both parties
3. Any required regulatory or third-party approvals
4. [Any additional user-provided conditions]

### Section 5 — Exclusivity (include only if exclusivity period provided)
- During the exclusivity period, [Other party] agrees not to negotiate with or solicit offers from third parties regarding the subject matter of this LOI
- [Your company] agrees to negotiate exclusively and in good faith with [Other party] during this period
- **This section is BINDING.**

### Section 6 — Confidentiality Obligations
- Each party agrees to keep the existence and terms of this LOI confidential, and to use information disclosed in connection with this LOI only for evaluating the proposed transaction
- Reference any existing NDA if applicable: "Subject to any existing Non-Disclosure Agreement between the parties..."
- **This section is BINDING.**

### Section 7 — Timeline and Next Steps

| Milestone | Target Date |
|---|---|
| LOI execution | [Effective Date] |
| Due diligence commencement | [+X days from signing] |
| Due diligence completion | [+Y days from signing] |
| Definitive agreement draft | [+Z days from signing] |
| Target closing | [user-provided or TBD] |

Populate based on user-provided dates; use reasonable defaults (due diligence: +30 days, definitive agreement: +45 days) if not specified.

### Section 8 — Binding vs Non-Binding Provisions
Standard LOI boilerplate:
- "Except for Sections 5 (Exclusivity) and 6 (Confidentiality), which are legally binding on the parties, this LOI is an expression of intent only and does not constitute a legally binding obligation on either party to complete the proposed transaction."
- "Nothing in this LOI shall require either party to complete the transaction or prevent either party from terminating discussions at any time."

### Signature Block

Two signature columns, one for each party:

```
[Your company]                        [Other party]
Signature: ____________________       Signature: ____________________
Name:      ____________________       Name:      ____________________
Title:     ____________________       Title:     ____________________
Date:      ____________________       Date:      ____________________
```

## Step 4 — Generate Output

### Primary: HTML → PDF via puppeteer

Build an HTML file with inline CSS using brand colors and font. Use A4 format with margins (20mm top/bottom, 25mm left/right). Generate PDF:

```bash
node -e "
const puppeteer = require('puppeteer');
const fs = require('fs');
(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(fs.readFileSync('/tmp/loi.html', 'utf8'));
  await page.pdf({ path: './loi-{party-slug}-$(date +%Y-%m-%d).pdf', format: 'A4', printBackground: true, margin: { top: '20mm', bottom: '20mm', left: '25mm', right: '25mm' } });
  await browser.close();
})();
"
```

Party slug = other party name lowercased, spaces replaced with hyphens, special characters removed.

### Fallback: Markdown

If puppeteer fails or is unavailable, generate the full LOI as a Markdown file. Save to `./loi-{party-slug}-{date}.md`.

## Step 5 — Save and Confirm

Save the output to:
- PDF: `./loi-{party-slug}-{date}.pdf`
- Markdown fallback: `./loi-{party-slug}-{date}.md`

Confirm to the user:
- File path and format saved
- LOI type and both party names
- Whether exclusivity clause is included (and if so, note it is binding)
- Repeat the legal disclaimer: **This is a template — have it reviewed by legal counsel before signing.**

## Error Handling

| Error | Action |
|---|---|
| LOI type not specified | Ask: "Is this LOI for a partnership, acquisition, investment, or reseller arrangement?" |
| Deal overview too vague | Ask: "Can you describe in 1-3 sentences what the proposed deal involves?" |
| Both party names missing | Ask for each party's full legal name |
| Jurisdiction not provided | Ask: "What state or country should govern this agreement?" |
| puppeteer not found | Offer to install with npm, or fall back to Markdown |
| Logo file not found | Skip logo, note in output: "Logo not included — file not found" |
| Closing date in the past | Warn user and ask if they want to update it |
