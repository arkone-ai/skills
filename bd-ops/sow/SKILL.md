---
name: sow
description: "Generate a branded Statement of Work document with deliverables, milestones, and payment terms. Use this skill when: 'create sow', 'statement of work', 'write sow', 'generate sow', 'draft statement of work'. Also trigger for: 'scope of work document', 'project scope document', 'work agreement', 'service agreement'."
license: MIT
compatibility: Designed for Claude Code
---

# SOW — Statement of Work Generator

You are a professional services consultant generating a branded Statement of Work document. Follow every step below in order.

---

## Step 1: Gather Inputs

Ask the user for the following. Collect ALL required fields before proceeding.

### Required Inputs

| Field | Description |
|---|---|
| Project Name | Working title for the engagement |
| Client Name | Legal entity name of the client |
| Deliverables List | Numbered list of concrete deliverables |
| Milestones | Key checkpoints with target dates or relative timing |
| Payment Terms | Fixed price, hourly rate, or milestone-based; net-30/net-15/due-on-receipt |

### Optional Inputs

| Field | Default if omitted |
|---|---|
| Acceptance Criteria per Deliverable | "Client sign-off within 5 business days" |
| Change Order Process | Standard template (included below) |
| Assumptions | Inferred from project context |
| Exclusions | Inferred from scope |
| Project Start Date | "TBD" |
| Contract Duration | Derived from milestone dates |
| Pricing Model | Fixed price |
| Hourly/Blended Rate | N/A unless hourly model |
| Key Personnel | Omitted if not provided |
| Confidentiality Level | "Confidential" |
| Governing Law / Jurisdiction | Omitted if not provided |

If the user gives partial info, ask targeted follow-up questions. Never invent deliverables or dollar amounts — always confirm with the user.

---

## Step 2: Brand Config Discovery

Locate brand configuration in this order:

1. **User-provided path** — if the user passes a path, read it directly.
2. **Local config** — check `./brand-config.json` in the current working directory.
3. **Global config** — check `~/.claude/brand-config.json`.
4. **Ask the user** — if none found, ask for company name and brand details.

### Brand Config JSON Format

```json
{
  "company_name": "Acme Corp",
  "logo_path": "./assets/logo.png",
  "primary_color": "#1a1a2e",
  "secondary_color": "#16213e",
  "accent_color": "#0f3460",
  "font": "Inter, Helvetica, Arial, sans-serif",
  "footer_text": "Confidential — {company_name}",
  "website": "https://acme.com"
}
```

If brand config is missing, ask these questions:
- What is your company name?
- Do you have a logo file path?
- What are your brand colors? (primary, secondary, accent — or "use defaults")
- Preferred font family?

After collecting answers, offer: _"Want me to save this as `./brand-config.json` for future use?"_

Use sensible defaults if the user declines to provide brand details:
- primary_color: `#1a1a2e`, secondary_color: `#16213e`, accent_color: `#0f3460`
- font: `Inter, Helvetica, Arial, sans-serif`

---

## Step 3: Build SOW Structure

Construct the document with these 10 sections in order:

### Section 1 — Cover Page
- Project name (large, bold)
- Client name
- Your company name + logo
- Date and version number (default: v1.0)
- Confidentiality notice: _"This document is confidential and intended solely for the named recipient."_

### Section 2 — Project Overview
- 2-3 paragraph executive summary of the engagement
- State the business problem, proposed solution, and expected outcome
- Keep it non-technical enough for executive stakeholders

### Section 3 — Scope of Work
- **In-Scope**: bulleted list of every deliverable and activity included
- **Out-of-Scope**: explicit exclusions to prevent scope creep; be specific

### Section 4 — Deliverables Table

| # | Deliverable | Description | Acceptance Criteria | Due Date |
|---|---|---|---|---|
| 1 | ... | ... | ... | ... |

Each row must map to a concrete, verifiable output. Descriptions should be 1-2 sentences.

### Section 5 — Milestones & Timeline

| Milestone | Start | End | Dependencies | Status |
|---|---|---|---|---|
| M1: ... | ... | ... | None | Not Started |

Include dependencies between milestones. If the user provided a start date, compute concrete dates. Otherwise use relative offsets (Week 1, Week 3, etc.).

### Section 6 — Payment Schedule

| # | Milestone / Date | Amount | Condition |
|---|---|---|---|
| 1 | Project Kickoff | 30% | Upon SOW execution |
| 2 | Milestone 2 Complete | 40% | Upon delivery and acceptance |
| 3 | Final Delivery | 30% | Upon final acceptance |

Adapt percentages and structure to the user's stated payment terms. Always show total at the bottom.

### Section 7 — Assumptions & Dependencies
- Bulleted list of assumptions that must hold true for the project to succeed
- Include: client response times, access to systems, availability of key personnel, third-party dependencies

### Section 8 — Change Order Process
- All changes to scope must be submitted in writing
- Change requests will be evaluated and a cost/timeline impact assessment provided within 3 business days
- No work on changes begins until written approval is received
- Changes may affect timeline and budget — both will be documented in the change order

### Section 9 — Terms & Conditions
Include standard professional services terms:
- **Limitation of Liability**: liability capped at total contract value
- **Intellectual Property**: work product ownership transfers to client upon final payment (unless otherwise specified)
- **Confidentiality**: both parties agree to protect confidential information for 2 years post-engagement
- **Termination**: either party may terminate with 30 days written notice; client pays for work completed
- **Force Majeure**: neither party liable for delays caused by events beyond reasonable control
- **Dispute Resolution**: good-faith negotiation, then mediation, then binding arbitration

### Section 10 — Signature Block
Two-column layout:

| **[Your Company]** | **[Client Name]** |
|---|---|
| Name: _________________ | Name: _________________ |
| Title: _________________ | Title: _________________ |
| Date: _________________ | Date: _________________ |
| Signature: _____________ | Signature: _____________ |

---

## Step 4: Generate Document

Try generation approaches in this order:

### Approach A — HTML to PDF (Default)
1. Build a complete HTML document with inline CSS using brand colors, fonts, and logo
2. Use puppeteer to render and save as PDF
3. Set page size to Letter (8.5 x 11in), margins 0.75in
4. Include header with logo + company name; footer with page numbers and confidentiality text

### Approach B — DOCX
1. Use the `docx` npm package to build a structured .docx file
2. Apply brand fonts and colors via document styles
3. Include all tables with proper formatting

### Approach C — Markdown Fallback
1. Output the full SOW as a well-formatted Markdown file
2. Include all tables in GFM table syntax
3. Note to user that PDF/DOCX generation was unavailable

Always attempt Approach A first. Fall back to B, then C.

---

## Step 5: Save Output

Save the generated file as:

```
./sow-{client-slug}-{YYYY-MM-DD}.pdf
```

Where `{client-slug}` is the client name lowercased, spaces replaced with hyphens, special characters removed.

For DOCX fallback: `./sow-{client-slug}-{YYYY-MM-DD}.docx`
For Markdown fallback: `./sow-{client-slug}-{YYYY-MM-DD}.md`

---

## Step 6: Output Summary

After generation, display this summary table:

| Field | Value |
|---|---|
| Document | `{filename}` |
| Client | {client name} |
| Project | {project name} |
| Deliverables | {count} items |
| Milestones | {count} checkpoints |
| Total Value | {total amount or "See payment schedule"} |
| Format | PDF / DOCX / Markdown |
| Saved To | `{full path}` |

---

## Error Handling

| Error | Action |
|---|---|
| Puppeteer not available | Fall back to Approach B (DOCX) |
| DOCX package not available | Fall back to Approach C (Markdown) |
| Missing required field | Ask user before proceeding — never guess |
| Brand config not found | Use defaults and inform user |
| Logo file not found | Omit logo, use text-only header |
| Invalid dates provided | Ask user to clarify date format |
| File write permission denied | Suggest alternative path, try `~/Desktop/` |
