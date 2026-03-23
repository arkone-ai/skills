---
name: meeting-brief
description: "Generate a pre-meeting briefing document with attendee research, company context, and talking points. Use this skill when: 'prep me for a meeting', 'meeting brief', 'create meeting prep', 'research before my call with', 'who am I meeting with'. Also trigger for: 'meeting preparation', 'call prep', 'pre-meeting research', 'meeting dossier'."
license: MIT
compatibility: Designed for Claude Code
---

# Skill: meeting-brief

Generate a comprehensive pre-meeting briefing document with attendee research, company context, and strategic talking points.

Use this skill before:
- Sales calls and demos
- Partner meetings and co-sell conversations
- Investor meetings and board updates
- Customer check-ins and QBRs
- Any external meeting where preparation gives you an edge

---

## Step 1: Gather Inputs

Collect the following from the user before starting research.

| Input | Required | Example |
|---|---|---|
| Company / prospect name | Yes | "Acme Corp" |
| Meeting attendees (names + titles if known) | Yes | "Jane Doe, VP Engineering" |
| Meeting purpose / agenda | No | "Demo of our API product" |
| Your company / product (1-liner) | No | "We build developer tooling for API observability" |
| Specific topics to cover | No | "Pricing, integration timeline" |
| Previous interactions / context | No | "Met at re:Invent, followed up via email" |
| Meeting date / time | No | "2026-03-25, 2pm ET" |

If the user provides a calendar invite or email thread, extract the above fields automatically.

---

## Step 2: Research

Use **WebSearch** and **WebFetch** to gather intelligence. Run searches in parallel where possible.

### Company Research

Search for and compile:
- What the company does (1-2 sentence summary)
- Company size (employees, revenue if public)
- Funding stage and recent raises
- Recent news (last 90 days — launches, partnerships, leadership changes)
- Tech stack (job postings, engineering blog, StackShare)
- Competitors and market position
- Key challenges the company or industry is facing

### Attendee Research

For each attendee, search for:
- Current role and tenure at the company
- Professional background (previous companies, education)
- LinkedIn summary and headline
- Recent public posts, talks, podcasts, or articles
- Areas of interest or expertise
- Mutual connections or shared communities

### Relationship Context

If the user provided prior interaction history, weave it in. Also search for:
- Any prior deals or partnerships between the two companies
- Shared investors, advisors, or board members
- Public mentions of one company by the other

---

## Step 3: Brand Config Discovery

Load the user's brand context so the brief can reference their own company accurately.

Check these locations in order:
1. If the user provided their company info in the prompt, use that
2. `./brand-config.json` in the current working directory
3. `~/.claude/brand-config.json` in the home directory
4. If none found, ask the user for at minimum their `company_name`

Minimal required field: `company_name`. Optional fields that improve the brief: `product_summary`, `value_prop`, `target_audience`, `website`.

If brand config was provided inline but no file exists, offer to save it to `~/.claude/brand-config.json` for future use.

---

## Step 4: Structure the Brief

Assemble the final document with the following sections. Write in a direct, professional tone. Optimize for skimmability — use bullets, bold key terms, keep paragraphs short.

### Document Structure

```
# Meeting Brief — {Company Name}
**Date:** {meeting date or today's date}
**Prepared for:** {user's company name}
**Classification:** INTERNAL — DO NOT SHARE
```

**1. Meeting Details**
- Date and time
- Attendees (names, titles, company)
- Meeting purpose / agenda

**2. Company Snapshot**
Five-line overview covering: what they do, company size, stage/funding, HQ location, most relevant recent news. Use a table or tight bullet list.

**3. Attendee Profiles**
For each person, a mini-dossier:
- Name and title
- Background summary (2-3 sentences)
- What they likely care about in this meeting
- Relevant personal interests or recent activity
- Conversation angle (how to connect with this person)

**4. Conversation Starters**
2-3 personalized openers drawn from attendee research. These should feel natural, not scripted — reference a recent post, shared experience, or company milestone.

**5. Talking Points**
5-7 key points to cover during the meeting, ordered by priority. Each point should include:
- The point itself (1 sentence)
- Why it matters to this audience (1 sentence)
- Supporting evidence or data if available

**6. Questions to Ask**
5-7 strategic questions that demonstrate preparation and surface useful information. Mix discovery questions with validation questions. Avoid anything easily answered by their website.

**7. Potential Objections**
2-3 likely concerns or pushback the attendees may raise, each with:
- The objection
- Why they might raise it
- How to address it (1-2 sentences)

**8. Desired Outcome**
A clear statement of what a successful meeting looks like, based on the meeting purpose. Include a primary outcome and a fallback outcome.

**9. Action Items**
Leave this section as a blank template for the user to fill during or after the meeting:
```
- [ ] ...
- [ ] ...
- [ ] ...
```

### Save the File

Save the completed brief to: `./meeting-brief-{company-slug}-{YYYY-MM-DD}.md`

Where `{company-slug}` is the company name lowercased with spaces replaced by hyphens.

---

## Step 5: Output Summary

After saving, print: file path, number of attendees researched, one key insight worth highlighting, and a reminder to review before the meeting.

---

## Error Handling

| Problem | Action |
|---|---|
| Cannot find attendee info online | Note the gap in their profile, flag for manual research |
| Company is pre-launch or stealth | Use whatever is available (Crunchbase, AngelList), note limited info |
| No meeting purpose provided | Generate a general-purpose brief, ask user to refine |
| Brand config not found | Ask for company name at minimum, proceed with what's given |
| WebSearch returns no results | Try alternate search queries (full name + company, company + role) |
| Attendee has a very common name | Ask user to confirm or provide LinkedIn URL |
