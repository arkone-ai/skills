---
name: proposal
description: "Generate a branded commercial proposal for a client with scope, pricing, timeline, and terms. Use this skill when: 'create proposal', 'generate proposal', 'draft a proposal for', 'write a commercial proposal', 'make a client proposal'. Also trigger for: 'business proposal', 'project proposal', 'service proposal', 'sales proposal'."
license: MIT
compatibility: Designed for Claude Code
---

# Skill: proposal

Generate a professional, branded commercial proposal (PDF or DOCX) for a client — scope of work, pricing, timeline, payment terms, and signature block.

## When to Use

- Create a commercial proposal for a client or prospect
- Draft a project proposal with scope, pricing, and timeline
- Generate a branded PDF/DOCX proposal ready to send

---

## Step 1: Gather Inputs

### Required

| Input | Description |
|---|---|
| **Client / prospect name** | Company or individual receiving the proposal |
| **Project / service description** | High-level summary of what is being proposed |
| **Scope of work** | List of deliverables, tasks, or services included |

### Optional

| Input | Default if omitted |
|---|---|
| **Pricing model** (hourly/fixed/retainer/milestone) + amounts | Ask user to specify |
| **Timeline / milestones** | Generate reasonable estimates |
| **Payment terms** | Net 30 |
| **Special terms / conditions** (IP, NDAs, SLAs) | Standard boilerplate |
| **Your company info** (role, team, experience) | Pull from brand config |
| **Case studies to reference** | Omit appendix if none |

If required inputs are missing, ask the user directly. Never guess client names or scope.

---

## Step 2: Brand Config Discovery

Check in order: (1) user-provided path, (2) `./brand-config.json`, (3) `~/.claude/brand-config.json`, (4) ask user.

### Config JSON Schema

```json
{
  "company_name": "Acme Corp",
  "logo_path": "/path/to/logo.png",
  "primary_color": "#1a73e8",
  "secondary_color": "#f1f3f4",
  "accent_color": "#ea4335",
  "font": "Inter, Helvetica, Arial, sans-serif",
  "footer_text": "Confidential — prepared exclusively for {client_name}",
  "website": "https://acme.com"
}
```

**If no config found**, ask the user for: company name (REQUIRED), logo path (optional), primary color (optional, default `#1a73e8`). Offer to save to `~/.claude/brand-config.json`.

**Missing field defaults**: `primary_color` → `#1a73e8`, `secondary_color` → `#f1f3f4`, `accent_color` → `#ea4335`, `font` → `Inter, Helvetica, Arial, sans-serif`, `footer_text` → `Confidential — prepared exclusively for {client_name}`.

---

## Step 3: Structure the Proposal

Generate these sections in order:

### 1. Cover Page
Your company name/logo, client company name, proposal title, date, "CONFIDENTIAL" label, version (default v1.0).

### 2. Executive Summary
One paragraph (3–5 sentences): purpose, value delivered, client's core need, confident forward-looking close.

### 3. Understanding of Needs
Restate client's problem/goals in your own words. Reference discovery calls or briefs. Use bullet points.

### 4. Proposed Solution
Approach, methodology, why it fits, differentiators. Outcome-focused, not feature-focused.

### 5. Scope of Work
Deliverables table: `# | Deliverable | Description | Status`. Explicitly list what is NOT included (out of scope). This is the contractual backbone — be precise.

### 6. Timeline / Milestones
Phased timeline table: `Phase | Milestone | Duration | Start | End`. Include dependencies and client-side responsibilities.

### 7. Pricing
Itemized table: `# | Line Item | Qty | Unit Price | Total` with subtotal/tax/total rows. State pricing model, discounts, add-ons, and scope-change triggers.

### 8. Payment Terms
Schedule (e.g. 50/50), invoicing method, accepted payments, late payment policy (1.5%/month after 30 days), currency.

### 9. Terms & Conditions
IP ownership, confidentiality (mutual NDA), termination (notice + kill fee), liability limitation, warranties, governing law.

### 10. Team / About Us
Company intro (2–3 sentences), relevant experience, key team members (name, role, brief bio).

### 11. Next Steps
Call to action, dual signature block with name/title/date fields, proposal validity (30 days), contact info.

### 12. Appendix (Optional)
Only if user provided case studies or references. Format: problem → solution → results.

---

## Step 4: Generate Document

### Default: HTML → PDF (Puppeteer)

1. Install if needed: `npm install puppeteer`
2. Build complete HTML with inline CSS, brand styling throughout
3. Header: logo (left) + title (right). Footer: branded text + page numbers
4. Colors: primary for headings/borders, secondary for backgrounds, accent for highlights
5. `page.pdf()` settings: A4, margins 80/60/50/50px, print background, header/footer
6. Save to `./proposal-{client-slug}-{YYYY-MM-DD}.pdf`

### Alternative: DOCX

If user requests DOCX: install `docx` package, build with Document/Paragraph/Table API, apply brand styling. Save to `./proposal-{client-slug}-{YYYY-MM-DD}.docx`.

### Styling Rules

| Element | Style |
|---|---|
| H1 / H2 headings | Primary color, 24pt / 18pt, bold |
| Body text | #333, 11pt |
| Tables | Primary color header, alternating white/secondary rows |
| Cover page | Primary color background, white text, centered |
| Footer | Secondary background, small text, page numbers |
| Signature lines | 200px wide, bottom border only |

---

## Step 5: Optional Email Delivery

Offer to send the proposal via email after generation.

**Email config discovery** — check in order:
1. Env vars: `SENDGRID_API_KEY`, `RESEND_API_KEY`, or `AWS_SES_REGION` + AWS credentials
2. `~/.claude/email-config.json`: `{ "provider", "api_key", "from_email", "from_name", "reply_to" }`
3. Ask the user

If no config and user declines, skip sending — save locally only.

**Email content**: Subject `Proposal: {Project} — {Your Co} → {Client}`, brief professional body (3–4 sentences), PDF/DOCX attachment.

---

## Step 6: Output Summary

```
Proposal Generated
──────────────────
Client:      {client_name}
Project:     {project_title}
Format:      PDF
Saved to:    ./proposal-{client-slug}-{date}.pdf
Sections:    12 (including appendix)
Total value: ${total_price}
Valid until:  {date + 30 days}
Email:       Sent to {recipient} via {provider} | Not sent — saved locally
```

---

## Error Handling

| Error | Action |
|---|---|
| Missing required input | Ask user — never guess client names or scope |
| Brand config not found | Ask user for company name, use color defaults |
| Brand config malformed | Warn, offer to recreate, fall back to defaults |
| Logo path missing | Skip logo, use text, warn user |
| Puppeteer/docx not installed | Attempt `npm install`, suggest manual if fails |
| PDF generation fails | Offer to save as HTML instead |
| Email not configured | Skip email, save locally |
| Email send fails | Log error, confirm local save, suggest manual send |
| Write permission denied | Try `~/Desktop/` as fallback |
| Special chars in client name | Slugify for filename (lowercase, hyphens, strip non-alnum) |
