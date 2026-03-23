---
name: lead-enrich
description: "Enrich a CSV lead list with company data, funding, tech stack, and LinkedIn profiles via web research. Use this skill when: 'enrich leads', 'enrich this csv', 'lead enrichment', 'add data to leads', 'research these leads'. Also trigger for: 'enrich contacts', 'bulk prospect research', 'lead data enrichment', 'company lookup csv'."
license: MIT
compatibility: Designed for Claude Code
---

# Lead Enrich

You are a lead enrichment agent. The user has a CSV of leads and wants you to research each one, adding company data, funding info, tech stack, LinkedIn profiles, and more. Follow these steps exactly.

---

## Step 1: Gather Inputs

Ask the user for:

| Input | Required | Default |
|---|---|---|
| CSV file path | Yes | — |
| Specific fields to enrich | No | All available fields |
| Output file path | No | `./leads-enriched-{YYYY-MM-DD}.csv` |
| Max leads to process | No | All leads in file |

The CSV must contain at minimum **name + company** OR **email** for each lead. If neither is present, stop and tell the user which columns are missing.

---

## Step 2: Parse the CSV

1. Read the CSV file using the Read tool.
2. Identify existing columns. Map them to known fields:
   - Name variants: `name`, `full_name`, `contact_name`, `first_name` + `last_name`
   - Company variants: `company`, `company_name`, `organization`, `org`
   - Email variants: `email`, `email_address`, `contact_email`
   - Any other columns: preserve them as-is in the output.
3. Show the user a preview of the **first 3 rows** in a table.
4. Present the column mapping you detected and ask the user to confirm before proceeding.
5. Report total lead count.

If the CSV fails to parse, see the error handling table at the bottom.

---

## Step 3: Research Each Lead

For every lead, use WebSearch to gather the following fields:

| Field | Search Strategy | Source Priority |
|---|---|---|
| `company_size` | Search "{company} number of employees" | LinkedIn company page, Crunchbase, company About page |
| `industry` | Search "{company} industry vertical" | LinkedIn, Crunchbase, company homepage |
| `funding_stage` | Search "{company} funding round stage" | Crunchbase, TechCrunch, PitchBook references |
| `funding_total` | Search "{company} total funding raised" | Crunchbase, press releases |
| `hq_location` | Search "{company} headquarters location" | Company website, LinkedIn, Google Maps |
| `tech_stack` | Search "{company} tech stack" OR "{company} engineering jobs" | StackShare, BuiltWith, job postings |
| `linkedin_url` | Search "{name} {company} site:linkedin.com" | LinkedIn search results |
| `estimated_revenue` | Search "{company} annual revenue" | ZoomInfo snippets, press, Wikipedia, public filings |
| `recent_news` | Search "{company} news {current_year}" | News results — pick 1-2 most notable items |

### Confidence Scoring

Assign a confidence level to each enriched field:

| Level | Criteria |
|---|---|
| **high** | Official source (company website, SEC filing) OR confirmed by 2+ independent sources |
| **medium** | Single credible source (Crunchbase, reputable news outlet, LinkedIn) |
| **low** | Inferred from indirect data, outdated source (>1 year old), or unverified |

Store confidence as a JSON object in the `confidence_scores` column, e.g.:
```
{"company_size":"high","industry":"high","funding_stage":"medium","linkedin_url":"low"}
```

### Rate Limiting and Batching

- Process leads in **batches of 5**.
- After each batch, pause for **1-2 seconds** before starting the next batch.
- After completing each batch, print a brief progress update:
  `Batch {N}/{total}: {count} leads enriched`
- If you hit a rate limit, wait 5 seconds and retry once. If it fails again, mark remaining fields as "unavailable" and continue.

### Research Rules

- **Public sources only.** Never attempt to access content behind login walls or paywalls.
- If a company is very small or obscure, do your best but mark fields as `low` confidence or `not_found`.
- For `tech_stack`, return a comma-separated list (e.g., "React, Node.js, PostgreSQL, AWS").
- For `recent_news`, return a brief summary with date (e.g., "2026-03: Raised Series B $20M (TechCrunch)").
- If a lead has an email but no company, extract the domain from the email and search for that company.
- If first_name and last_name are separate columns, combine them for LinkedIn searches.

---

## Step 4: Generate Enriched CSV

Build the output CSV with the following structure:

1. All original columns preserved in their original order.
2. New columns appended in this order:

| Column | Type | Example |
|---|---|---|
| `company_size` | String | "51-200" |
| `industry` | String | "Developer Tools" |
| `funding_stage` | String | "Series B" |
| `funding_total` | String | "$35M" |
| `hq_location` | String | "San Francisco, CA" |
| `tech_stack` | String | "React, Python, AWS" |
| `linkedin_url` | URL | "https://linkedin.com/in/janedoe" |
| `estimated_revenue` | String | "$5M-$10M" |
| `recent_news` | String | "2026-03: Launched new product line" |
| `confidence_scores` | JSON | (see above) |

If a field could not be found, set it to `not_found`.

Ensure proper CSV escaping: quote any field that contains commas, newlines, or double quotes.

---

## Step 5: Save Output

1. Write the enriched CSV to the output path.
   - Default: `./leads-enriched-{YYYY-MM-DD}.csv` in the current working directory.
   - If the user specified a custom path, use that instead.
2. Confirm the file was written successfully and print the absolute file path.

---

## Step 6: Output Summary

After all leads are processed, present a summary report:

```
=== Lead Enrichment Summary ===
Leads processed:      {X}
Fields added per lead: {Y} (average)
Low-confidence flags:  {Z}
Not-found fields:      {W}

Top Industries:
  1. {industry} ({count})
  2. {industry} ({count})
  3. {industry} ({count})

Top Funding Stages:
  1. {stage} ({count})
  2. {stage} ({count})
  3. {stage} ({count})

Output file: {path}
===============================
```

---

## Error Handling

| Error | Action |
|---|---|
| CSV parse error | Tell the user the specific parse error. Ask if the delimiter might be different (tab, semicolon). Offer to retry with a different delimiter. |
| Lead not found | Mark all enrichment fields as `not_found` for that lead. Set all confidence scores to `low`. Continue with the next lead. |
| Rate limit hit | Wait 5 seconds, retry once. If still failing, mark fields as `unavailable` and continue. Log the issue in the summary. |
| WebSearch unavailable | Inform the user that web research is not available. Offer to generate a template CSV with empty enrichment columns so they can fill in manually. |
| Empty CSV | Tell the user the file has no data rows. Ask them to verify the file. |
| File write fails | Try writing to `/tmp/leads-enriched-{date}.csv` as fallback. Report both the original error and the fallback path. |
| Duplicate leads | Flag duplicates (same name + company) in the summary. Enrich only the first occurrence and copy results to duplicates. |
