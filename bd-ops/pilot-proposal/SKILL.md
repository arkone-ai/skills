---
name: pilot-proposal
description: "Generate a branded lightweight pilot or POC proposal document with success criteria, timeline, and conversion terms. Use this skill when: 'create pilot proposal', 'pilot agreement', 'POC proposal', 'proof of concept document', 'trial proposal'. Also trigger for: 'pilot plan', 'pilot scope', 'POC scope', 'pilot terms', 'evaluation proposal'."
license: MIT
compatibility: Designed for Claude Code
---

# Pilot Proposal

Generate a concise, branded pilot/POC proposal document (3-5 pages) with success criteria, phased timeline, scope, responsibilities, and conversion terms. Gets pilots signed faster than a full SOW.

## When to Use

- Proposing a time-limited pilot to a prospect
- Defining POC scope and success criteria before starting
- Creating a lightweight agreement to start a trial engagement

## Step 1: Gather Inputs

### Required

| Input | Description |
|---|---|
| Prospect company | Company name |
| Product/service being piloted | What specifically is being trialed |
| Success criteria | What defines a successful pilot (can be vague — you will structure it) |
| Pilot duration | e.g., 30 days, 60 days, 90 days |

### Optional

| Input | Default |
|---|---|
| Pricing | Free pilot |
| Resources required | To be defined in document |
| Executive sponsor | Not specified |
| Technical requirements | Not specified |
| Conversion terms | If pilot succeeds, transition to standard agreement |

## Step 2: Brand Config Discovery

Check for a brand config file at these locations, in order:

1. Path explicitly provided by the user
2. `./brand-config.json` in the current working directory
3. `~/.claude/brand-config.json` global config
4. If none found, ask the user interactively

### Brand config format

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

### If no config file is found

Ask for:

| Field | Required | Default |
|---|---|---|
| Company name | Yes | — |
| Logo path | No | Generate without logo |
| Primary color (hex) | No | `#1a73e8` |
| Secondary color (hex) | No | `#174ea6` |
| Accent color (hex) | No | `#34a853` |
| Font | No | Inter |
| Footer text | No | `Confidential — {company_name}` |

After collecting, offer to save to `~/.claude/brand-config.json` for future use.

### Applying brand assets

| Asset | Where to apply |
|---|---|
| Logo | Cover page (centered or top-right), document header |
| Primary color | Headings, section titles, table headers |
| Secondary color | Sub-headings, borders |
| Accent color | Success criteria highlights, timeline milestones |
| Font | All text — fallback to system sans-serif |
| Footer text | Bottom of every page |

## Step 3: Build Document Structure

Keep the document to 3-5 pages max. This is not a full SOW — it should be fast to read and easy to sign.

### Cover Page

```
{Your company logo}

Pilot Proposal

Prepared for: {Prospect Company}
Prepared by: {Your company}
Date: {YYYY-MM-DD}
Pilot Duration: {X days}
```

### 1. Pilot Overview

2-3 paragraphs max:
- What is being piloted (specific product/service, scope)
- Why this pilot (the prospect's stated goal or pain point)
- Who is involved (key contacts from both sides, executive sponsor if named)

### 2. Success Criteria

Table format — be specific. Vague criteria = failed pilots.

| Metric | Target | Measurement Method | Review Date |
|---|---|---|---|
| {e.g., Response time} | {e.g., <200ms} | {e.g., Automated monitoring} | {date} |
| {e.g., User adoption} | {e.g., ≥80% of target users} | {e.g., Usage report} | {date} |

If user provided vague criteria, convert them to measurable metrics and confirm with them.

### 3. Timeline

Three phases with clear milestones:

| Phase | Duration | Key Activities | Milestone |
|---|---|---|---|
| Setup | Week 1 | Environment provisioning, access setup, kickoff call | Go-live ready |
| Execution | Weeks 2-{N} | Active usage, weekly check-ins, issue triage | Mid-pilot review |
| Evaluation | Final week | Results analysis, success criteria review, decision meeting | Go/no-go decision |

### 4. Scope

What's in and what's out — prevents scope creep.

**Included:**
- {List specific features, use cases, or services included}

**Excluded:**
- {List anything explicitly out of scope}
- Custom integrations not listed above
- Data migration from legacy systems (unless specified)

### 5. Resources & Responsibilities

| Task | Your Team | Prospect's Team |
|---|---|---|
| Environment setup | {owner} | {owner} |
| User training | {owner} | — |
| Weekly check-ins | {owner} | {owner} |
| Data provision | — | {owner} |
| Success criteria tracking | {owner} | {owner} |

### 6. Pricing & Terms

**Pilot pricing:** {Free / ${amount} / discounted rate}

**What's included at this price:** {list}

**Conversion terms:** If success criteria are met by end of pilot, transition to {standard plan/agreement} at {standard pricing}. {X}-day notice required to proceed or discontinue after pilot completion.

**Payment:** {If paid pilot: Net 30 from pilot kickoff date}

### 7. Data & Security

- All data provided by {Prospect} is used solely for the purposes of this pilot
- Data is handled in accordance with {Your company}'s security practices and applicable regulations
- Data will be {retained for X days / deleted} following pilot completion unless otherwise agreed
- {Add any relevant compliance notes: SOC2, GDPR, HIPAA, etc.}

### 8. Next Steps

| Step | Owner | Date |
|---|---|---|
| Review and sign this proposal | {Prospect contact} | {date} |
| Schedule kickoff call | Both | Within {X} days of signing |
| Kickoff call | Both | {target date} |

### Signature Block

```
Agreed and accepted by:

{Your company}                      {Prospect company}

_________________________           _________________________
Name:                               Name:
Title:                              Title:
Date:                               Date:
```

## Step 4: Generate the Document

### Approach A: HTML → PDF (default)

1. Write the full document as styled HTML with brand colors, logo, and fonts
2. Use CSS for clean typography, section breaks, and a signature page
3. Convert to PDF using:
   - `npx puppeteer` — print to PDF with `@page` margins
   - `wkhtmltopdf` — if installed
   - Fall back to saving as HTML if no tool available

### Approach B: PPTX via pptxgenjs (if user requests slides)

Generate as slides only if the prospect specifically needs a deck format. Pilot proposals are typically documents, not slides.

### Approach C: Markdown (fallback)

Save as `.md` if no PDF tool is available. Tell the user:
> "Generated as Markdown. Convert to PDF with `pandoc pilot-proposal.md -o pilot-proposal.pdf` or paste into Google Docs."

### File naming

```
./pilot-proposal-{prospect-slug}-{YYYY-MM-DD}.pdf
```

Where `{prospect-slug}` is the prospect company name lowercased with spaces replaced by hyphens.

## Step 5: Output Summary

```
Pilot Proposal Generated
─────────────────────────────────────
Prospect:       {company name}
Duration:       {X days}
Pricing:        {Free / $amount}
Success Criteria: {count} metrics defined
Format:         {PDF / HTML / Markdown}
Brand:          {config source or "manual"}
File:           ./pilot-proposal-{slug}-{date}.pdf
```

## Error Handling

| Error | Action |
|---|---|
| Missing success criteria | Ask user to describe what "success" looks like — then structure it into metrics |
| Vague pilot duration | Ask: "Is this a 30-, 60-, or 90-day pilot?" |
| Brand config not found | Ask for company name and primary color, proceed with defaults |
| No brand config and user declines | Generate with neutral styling (#1a73e8 as primary color) |
| Puppeteer not available | Try wkhtmltopdf, fallback to HTML, then Markdown |
| Logo file not found | Generate without logo, warn user |
| File write fails | Try `~/Downloads/` then `/tmp/`, inform user |
