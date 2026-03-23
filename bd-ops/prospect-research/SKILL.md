---
name: prospect-research
description: "Research a prospect company and build a structured dossier with company overview, key decision-makers, pain points, and conversation starters. Use this skill when: 'research this company', 'prospect research', 'tell me about this company before my call', 'build a dossier on', 'prep me for a meeting with'. Also trigger for: 'company research', 'account research', 'prospect intel'."
license: MIT
compatibility: Designed for Claude Code
---

# Skill: prospect-research

Research a prospect company using web search and build a structured dossier for business development outreach.

Invoke this skill when the user wants to:
- Research a company before a sales call or meeting
- Build a prospect dossier for BD outreach
- Understand a company's pain points, tech stack, and key people
- Find conversation starters for cold outreach
- Map their own product/service to a prospect's needs

---

## Step 1: Gather Inputs

Ask the user for the following before starting research. Do not proceed until you have at least the required input.

| Input | Required | Description |
|---|---|---|
| Company name or domain | Yes | The prospect company to research (e.g., "Acme Corp" or "acme.com") |
| Your product/service description | No | What you sell — used to map relevance to prospect pain points |
| Specific questions | No | Anything particular the user wants answered (e.g., "who owns cloud infrastructure decisions?") |
| Industry context | No | If the user knows the prospect's industry, use it to focus research |
| Meeting context | No | Type of meeting (cold call, demo, follow-up) — adjusts conversation starters |

If the user provided all inputs inline (e.g., "research Acme Corp, we sell observability tools"), skip the prompt and proceed directly to Step 2.

---

## Step 2: Research the Company

Use the WebSearch and WebFetch tools to gather information across these categories. Search methodically — run multiple searches per category to get comprehensive coverage. If a search returns thin results, try alternate queries.

### 2.1 Company Overview

Search for: `"{company name}" company overview`, `"{company name}" crunchbase`, `"{company name}" about us`

Gather:
- What they do (one-sentence description)
- Industry / vertical
- Founded year
- Headquarters location
- Company size (employees — check LinkedIn, Crunchbase, or company careers page)
- Funding stage and total funding (if startup/private)
- Revenue range (if public or reported)
- Business model (SaaS, marketplace, services, hardware, etc.)

### 2.2 Recent News (Last 6 Months)

Search for: `"{company name}" news {current year}`, `"{company name}" funding`, `"{company name}" launch announcement`, `"{company name}" partnership`

Gather:
- Funding rounds or acquisitions
- Product launches or major feature releases
- Leadership changes (new C-suite, VP hires)
- Partnerships or integrations announced
- Layoffs, restructuring, or pivots
- Awards, recognition, or notable press

Limit to the 5-8 most relevant items. Date each one.

### 2.3 Key People

Search for: `"{company name}" leadership team`, `"{company name}" site:linkedin.com CEO`, `"{company name}" CTO`, `"{company name}" VP engineering`, `"{company name}" VP sales`

Gather for each person:
- Name
- Title
- LinkedIn URL (if findable)
- Relevant background (prior companies, notable experience)

Focus on:
- CEO / Co-founders
- CTO / VP Engineering (if selling technical product)
- VP Sales / CRO (if selling sales tools)
- Head of relevant department (match to what you sell)
- Anyone the user specifically asked about

### 2.4 Tech Stack

Search for: `"{company name}" tech stack`, `"{company name}" site:stackshare.io`, `"{company name}" site:builtwith.com`, `"{company name}" engineering blog`, `"{company name}" careers engineer`

Gather:
- Programming languages and frameworks
- Cloud provider (AWS, GCP, Azure)
- Key infrastructure tools (Kubernetes, Terraform, etc.)
- SaaS tools they use (Salesforce, Slack, etc.)
- Any proprietary or notable technology

Job postings are the best source — search `"{company name}" careers backend engineer` or similar.

### 2.5 Pain Points and Challenges

Search for: `"{company name}" site:glassdoor.com reviews`, `"{company name}" site:g2.com`, `"{company name}" challenges`, `"{company name}" hiring difficulties`

Infer pain points from:
- Glassdoor reviews (common complaints about tooling, process, growth)
- G2 reviews of their own product (what customers complain about)
- Job postings (what they are urgently hiring for signals gaps)
- Recent news (if they had layoffs, they are cost-conscious; if they raised, they are scaling)
- Industry trends (what problems are common in their vertical)

### 2.6 Competitors

Search for: `"{company name}" competitors`, `"{company name}" vs`, `"{company name}" alternatives`

List 3-5 direct competitors with a one-line description of how they differ.

### 2.7 Relevance Mapping (Only If User Provided Their Product/Service)

If the user described what they sell, map it to the prospect:
- Which pain points your product addresses
- Which key people would be the buyer or champion
- Which competitors of the prospect are already customers of yours (if known)
- Specific value propositions tailored to this prospect

Skip this section entirely if the user did not provide their product/service.

---

## Step 3: Generate the Dossier

Compile all research into a structured markdown report with this exact format:

```markdown
# Prospect Dossier: {Company Name}

**Researched:** {YYYY-MM-DD}
**Domain:** {domain}
**Industry:** {industry}

---

## Company Overview

{2-3 sentence summary}

| Field | Detail |
|---|---|
| Founded | {year} |
| HQ | {location} |
| Employees | {range} |
| Funding | {stage — amount} |
| Business Model | {type} |

## Recent News

| Date | Event |
|---|---|
| {date} | {description} |

## Key People

| Name | Title | Background |
|---|---|---|
| {name} | {title} | {1-line background} |

## Tech Stack

| Category | Tools |
|---|---|
| Languages | {list} |
| Cloud | {provider} |
| Infrastructure | {list} |
| SaaS Tools | {list} |

## Pain Points

{Bulleted list of 3-6 inferred pain points with reasoning}

## Competitors

| Competitor | Differentiation |
|---|---|
| {name} | {how they differ} |

## Relevance to {Your Product} ← only if provided

{Bulleted mapping of your product to their pain points}

## Conversation Starters

{3-5 tailored opening lines for outreach, each with context on why it works}

---

*Generated by /prospect-research*
```

---

## Step 4: Save the Report

Save the dossier to the current working directory:

```
./prospect-research-{company-slug}-{YYYY-MM-DD}.md
```

Where `{company-slug}` is the company name lowercased with spaces replaced by hyphens.

Tell the user the file path after saving.

---

## Conversation Starters Guidelines

Generate 3-5 conversation starters. Each one should:
- Reference something specific from the research (a recent funding round, a job posting, a news item)
- Feel natural, not salesy — the goal is to show you did your homework
- Vary in tone: one warm/congratulatory, one problem-aware, one curiosity-driven
- Be 1-2 sentences max
- Include a note in parentheses explaining why this opener works

Example format:
> "Congrats on the Series B — scaling from 50 to 200 engineers is a different beast entirely. How are you thinking about developer tooling as the team grows?"
> *(Works because: references specific funding news + surfaces a pain point that scales with headcount)*

---

## Error Handling

| Situation | Action |
|---|---|
| Company not found / no results | Tell the user. Ask if they have an alternate name, domain, or URL. |
| Very little public info (stealth/early stage) | Report what you found. Note gaps explicitly. Suggest the user check LinkedIn directly. |
| Conflicting information across sources | Note the conflict. Present both versions. Let the user decide. |
| User asks for a public company | Proceed normally — public companies have more data. Add stock ticker and market cap to overview. |
| WebSearch or WebFetch fails | Retry once. If still failing, note the gap and continue with what you have. Never block the entire dossier on one failed search. |
| Too many results / information overload | Prioritize recency and relevance. Cap each section to avoid a 20-page report. |

---

## Important Notes

- Never fabricate information. If you cannot find something, say so explicitly.
- Date all news items. Undated news is nearly useless for BD.
- Prefer primary sources (company website, official press releases) over aggregator summaries.
- LinkedIn profiles are valuable but may not always be fetchable — note when a LinkedIn search was attempted but did not return results.
- The entire dossier should be completable in a single session. Do not ask the user to come back later.
