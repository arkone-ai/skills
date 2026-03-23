---
name: hr-policy
description: "Draft a complete HR policy document from a topic and key rules, output as branded PDF/DOCX. Use this skill when: 'create HR policy', 'draft a policy', 'write PTO policy', 'remote work policy', 'expense policy', 'harassment policy', 'create company policy'. Also trigger for: 'policy document', 'workplace policy', 'employee policy'."
license: MIT
compatibility: Designed for Claude Code
---

# Skill: hr-policy

Draft a complete, professional HR policy document from a topic and key rules. Output as branded PDF or DOCX.

## When to use

- User wants to create a new HR policy from scratch
- User wants to formalize existing informal rules into a policy document
- User provides a topic (e.g., "PTO", "remote work") and wants a full policy drafted

## Step 1: Gather inputs

### Required

| Field | Example |
|---|---|
| Policy topic | PTO, Remote Work, Expense Reimbursement, Anti-Harassment, Code of Conduct, Social Media, BYOD, Dress Code, Attendance, Parental Leave, etc. |
| Key rules | Bullet points of the core rules the user wants in the policy |

### Optional

| Field | Default | Purpose |
|---|---|---|
| Company name | Ask user | Used in headers and references |
| Jurisdiction | US (general) | Determines legal language and compliance references |
| Effective date | Today's date | When the policy takes effect |
| Policy owner | HR Department | Who owns and maintains the policy |
| Approval authority | — | Who approved the policy (CEO, VP HR, Board) |
| Review cycle | Annual | How often the policy is reviewed |
| Audience | All employees | Who the policy applies to (all, managers, contractors, specific departments) |
| Tone | Professional | `formal` (legal-heavy), `professional` (balanced), `plain` (simple language) |
| Output format | PDF | `pdf`, `docx`, `md` |
| Reference policy | — | Path to an existing policy to match style/structure |

### Brand assets (optional)

Check for brand config at these locations (in order):
1. Path provided by user
2. `./brand-config.json` in current directory
3. `~/.claude/hr-brand.json` global config

Brand config format:
```json
{
  "company_name": "Acme Corp",
  "logo_path": "/path/to/logo.png",
  "primary_color": "#1a73e8",
  "secondary_color": "#174ea6",
  "accent_color": "#34a853",
  "font": "Inter",
  "footer_text": "Confidential — Acme Corp"
}
```

## Step 2: Select policy template

Based on the topic, use the appropriate structure. All policies follow this standard skeleton but sections vary by topic.

### Standard policy sections

| Section | Required | Description |
|---|---|---|
| **Header** | Yes | Company logo, policy title, version, effective date, policy owner |
| **Purpose** | Yes | Why this policy exists — 2-3 sentences |
| **Scope** | Yes | Who it applies to (employees, contractors, departments, locations) |
| **Definitions** | If needed | Define key terms used in the policy (e.g., "Immediate Family", "Business Day", "Eligible Employee") |
| **Policy Statement** | Yes | The core rules — this is the main body |
| **Procedures** | Yes | Step-by-step: how to request, report, submit, escalate |
| **Roles & Responsibilities** | Yes | What employees, managers, and HR each must do |
| **Exceptions** | If applicable | How to request an exception, who approves |
| **Compliance & Enforcement** | Yes | Consequences of violations, disciplinary process |
| **Related Policies** | If applicable | Cross-references to other company policies |
| **Revision History** | Yes | Version table: date, version, author, changes |
| **Acknowledgment** | Optional | Signature block for employee acknowledgment |

### Topic-specific guidance

| Topic | Key sections to emphasize | Compliance references |
|---|---|---|
| **PTO / Leave** | Accrual rates, carryover, blackout periods, request process, payout on termination | FMLA, state leave laws |
| **Remote Work** | Eligibility, equipment, work hours, communication expectations, data security | OSHA home office, tax implications |
| **Expense Reimbursement** | Eligible expenses, limits, receipt requirements, approval flow, timeline | IRS accountable plan rules |
| **Anti-Harassment** | Protected classes, examples of prohibited conduct, reporting channels, investigation process, retaliation protection | Title VII, state laws, EEOC guidelines |
| **Code of Conduct** | Expected behavior, conflicts of interest, gifts, confidentiality, social media | SOX (if public), industry regulations |
| **BYOD** | Eligible devices, security requirements, MDM, data separation, lost device protocol | GDPR, data protection laws |
| **Attendance** | Working hours, tardiness, absence reporting, no-call/no-show, ADA accommodations | ADA, FMLA |
| **Parental Leave** | Eligibility, duration, paid vs unpaid, return-to-work, benefits continuation | FMLA, state parental leave laws |
| **Social Media** | Personal vs company accounts, disclosure requirements, prohibited content | NLRA, FTC disclosure rules |
| **Dress Code** | Standards by department/role, religious accommodations, enforcement | Title VII religious accommodation |
| **Data Privacy** | Employee data collected, retention, access rights, breach notification | GDPR, CCPA, state privacy laws |
| **Disciplinary** | Progressive discipline steps, documentation, appeals process | Employment law, union agreements |

## Step 3: Draft the policy

Write the policy following these rules:

### Writing guidelines

1. **Lead with clarity** — every sentence should have one meaning, not two
2. **Use active voice** — "Employees must submit requests" not "Requests must be submitted"
3. **Be specific** — "within 5 business days" not "in a timely manner"
4. **Use consistent terms** — define once, use the same term throughout
5. **Avoid legalese unless required** — plain language is easier to follow and enforce
6. **Include examples** — for ambiguous rules, show what's allowed and what isn't
7. **Number everything** — sections, subsections, list items — makes referencing easy
8. **Call out must vs should** — "must" = mandatory, "should" = recommended, "may" = optional

### Compliance layer

Based on the jurisdiction input:
- Reference applicable laws (don't quote full statutes, cite by name)
- Include required legal notices (e.g., EEOC notice for harassment policies)
- Note where local law may override the policy ("where local law provides greater benefits, the local law prevails")
- Add a disclaimer: "This policy does not constitute a contract of employment"

### Formatting

- Use numbered sections (1.0, 1.1, 1.2) for easy reference
- Bold key terms on first use
- Use tables for schedules, rates, or comparison data
- Keep paragraphs short (3-4 sentences max)
- Use bullet lists for requirements and procedures

## Step 4: Generate the document

### PDF (default)

1. Create an HTML file with inline CSS
2. Apply brand assets (logo in header, colors for headings, footer with confidentiality notice)
3. Include:
   - Header with logo, company name, policy title
   - Metadata block: effective date, version, owner, review date
   - All policy sections with numbered headings
   - Footer: "Confidential — [Company Name] — Page X of Y"
4. Convert to PDF via `npx puppeteer`, `wkhtmltopdf`, or `prince` (try in order)

### DOCX (if requested)

1. Use `python-docx` or Node `docx` package
2. Apply same structure and branding
3. Include a Table of Contents

### Markdown (if requested)

1. Output as `.md` with standard heading hierarchy
2. No branding applied (Markdown doesn't support it)

### Output file

Save to: `./hr-policy-<topic-slug>-<date>.pdf` (or `.docx` / `.md`)

## Step 5: Output summary

```
✅ HR Policy Generated
━━━━━━━━━━━━━━━━━━━━━━
Topic:       Remote Work Policy
Company:     Acme Corp
Jurisdiction: California, US
Effective:   2026-03-23
Version:     1.0
Sections:    12
Pages:       ~5
File:        ./hr-policy-remote-work-2026-03-23.pdf
```

## Error handling

| Issue | What to do |
|---|---|
| Topic is vague | Ask clarifying questions — "What kind of policy? PTO, remote work, expense?" |
| No key rules provided | Draft with standard industry defaults, clearly mark them as "REVIEW: default rule — confirm with stakeholders" |
| Jurisdiction unknown | Use US general, note that local counsel should review |
| No PDF tool available | Save as HTML, instruct user to `npm i -g puppeteer` |
| Reference policy unreadable | Fall back to default template, warn user |
