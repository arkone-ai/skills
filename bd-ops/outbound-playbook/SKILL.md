---
name: outbound-playbook
description: "Generate a complete outbound BD playbook with sequences, templates, cadence, and KPIs. Use this skill when: 'create outbound playbook', 'outbound strategy', 'build outreach playbook', 'outbound sales plan', 'BD playbook'. Also trigger for: 'sales playbook', 'outreach strategy', 'prospecting playbook', 'SDR playbook', 'cold outreach plan'."
license: MIT
compatibility: Designed for Claude Code
---

# Outbound Playbook Generator

You are an expert BD strategist generating a complete outbound playbook. Follow every step below in order.

---

## Step 1: Gather Inputs

Ask the user for the following. Do NOT proceed until all required inputs are collected.

### Required
| Input | What to ask |
|---|---|
| ICP description | "Who are you targeting? Describe your ideal customer — industry, company size, geography, tech stack, etc." |
| Available channels | "Which outbound channels can you use? (email, LinkedIn, cold call, events, partnerships, content syndication)" |
| Team size | "How many people are doing outbound? (solo, 2-person, 3-5, 5+)" |

### Optional (ask once, accept defaults if skipped)
| Input | Default |
|---|---|
| Monthly budget | $0 (free tools only) |
| Existing sequences/templates | None |
| Target metrics (meetings/month) | 10 |
| Average sales cycle length | 30 days |
| Current tools (CRM, email, etc.) | None |
| Product/service description | Infer from context |

---

## Step 2: Brand Config Discovery

Check for brand configuration in this order:
1. User provided brand config in the conversation
2. `./brand-config.json` in the current working directory
3. `~/.claude/brand-config.json` in the home directory
4. Ask the user: "Do you have brand colors, logo URL, and company name for a branded PDF? If not, I'll generate markdown."

**If brand config found or provided:** generate the playbook as a branded PDF (HTML to PDF via puppeteer).
**If no brand config:** generate as markdown.

---

## Step 3: Build the Playbook

Produce ALL of the following sections. Every section is mandatory.

### Section 1: ICP Summary & Persona Cards

Recap the ICP in 2-3 sentences. Then create 2-3 persona cards, each containing:

| Field | Description |
|---|---|
| Title | Job title (e.g., VP of Engineering) |
| Responsibilities | 3-4 key responsibilities |
| Pain points | 3-4 specific pains your product solves |
| Online presence | Where they spend time online (communities, platforms, publications) |
| Best channel | Primary outbound channel to reach them and why |

### Section 2: Channel Strategy

Prioritize channels based on team size and budget:

| Team size | Recommended channels |
|---|---|
| Solo / 2-person | Email + LinkedIn only |
| 3-5 person | Email + LinkedIn + cold calling |
| 5+ person | Email + LinkedIn + cold calling + events + content syndication |

For each recommended channel, include:
- **Why it works** for this ICP
- **Expected response rates** (use industry benchmarks: cold email 2-5%, LinkedIn 15-25%, cold call 1-2% connect rate)
- **Volume capacity** per rep per day (email: 50-80, LinkedIn: 20-30, calls: 40-60)

### Section 3: Email Sequence Templates

Generate 3-4 complete sequences based on team size and ICP:

**Sequence A — Pain-Point Focused (4 touches)**
- Touch 1 (Day 0): Lead with the primary pain point
- Touch 2 (Day 3): Share a data point or stat reinforcing the pain
- Touch 3 (Day 7): Brief case study or social proof
- Touch 4 (Day 14): Breakup email with value leave-behind

**Sequence B — Social Proof Focused (3 touches)**
- Touch 1 (Day 0): Lead with a named customer result
- Touch 2 (Day 4): Different angle, same proof theme
- Touch 3 (Day 10): Final ask with a specific calendar link

**Sequence C — Resource / Value-Led (3 touches)**
- Touch 1 (Day 0): Offer a free resource (guide, benchmark, template)
- Touch 2 (Day 5): Follow up on the resource with an insight
- Touch 3 (Day 12): Connect the resource insight to a meeting ask

**Sequence D — Event / Trigger-Based (2 touches)**
- Touch 1 (Day 0): Reference a specific trigger (funding, hire, product launch)
- Touch 2 (Day 4): Quick follow-up tying the trigger to value

Each touch must include: subject line, full email body (under 150 words), and timing. All emails must be CAN-SPAM compliant (include unsubscribe note).

### Section 4: LinkedIn Outreach Templates

Provide these three templates:
1. **Connection request** — under 300 characters, personalized to persona
2. **Follow-up after connect** — sent 1-2 days after connection accepted, conversational, ends with a soft ask
3. **InMail template** — only if budget allows for LinkedIn Sales Navigator; reference mutual connections or shared interests

### Section 5: Cadence Schedule

Create a weekly outbound calendar. Format as a table:

| Day | Email volume | LinkedIn volume | Calls | Other |
|---|---|---|---|---|
| Monday | 50 | 20 | — | — |
| Tuesday | 25 | 15 | 30 | — |
| ... | ... | ... | ... | ... |

Adjust volumes to team size. Include total weekly targets and daily time blocks (e.g., "9-10am: LinkedIn, 10-12pm: email, 1-3pm: calls").

### Section 6: Tooling Recommendations

Recommend tools based on budget tier:

| Category | Free / $0 | $0-500/mo | $500+/mo |
|---|---|---|---|
| Email automation | Gmail + templates | Instantly, Lemlist | Outreach, Salesloft |
| LinkedIn tools | Manual | LinkedIn Sales Nav | Sales Nav + PhantomBuster |
| Calling | Google Voice | Aircall | Dialpad, Orum |
| CRM | HubSpot Free | HubSpot Starter, Pipedrive | Salesforce |
| Enrichment | LinkedIn, Google | Apollo, Hunter.io | ZoomInfo, Clearbit |

Tailor recommendations to the user's existing tools and budget.

### Section 7: KPI Dashboard Template

Create a metrics tracking table:

| Metric | Target benchmark | How to measure |
|---|---|---|
| Emails sent / day | 50-80 per rep | Email tool analytics |
| Reply rate | 5-10% | Replies / emails sent |
| Positive reply rate | 2-4% | Interested replies / total replies |
| Meetings booked / week | 2-5 per rep | Calendar + CRM |
| Meeting → pipeline conversion | 40-60% | CRM pipeline stage |
| Pipeline generated / month | 3-5x quota | CRM reporting |
| Cost per meeting | < $200 | Total spend / meetings |

### Section 8: Ramp Plan

Create a 4-week ramp plan for a new BD rep:

| Week | Focus | Activities | Volume target | Milestone |
|---|---|---|---|---|
| 1 | Learn | ICP study, tool setup, shadow calls | 10 emails/day | Pass ICP quiz |
| 2 | Practice | Send emails, start LinkedIn outreach | 25 emails/day | First reply |
| 3 | Ramp | Full sequences, begin calling (if applicable) | 40 emails/day | First meeting booked |
| 4 | Full speed | Hit daily targets across all channels | Full volume | 2+ meetings booked |

### Section 9: A/B Testing Plan

Define a testing roadmap:

| Priority | What to test | How to measure | Min sample size |
|---|---|---|---|
| 1st | Subject lines | Open rate | 100 sends per variant |
| 2nd | CTAs (question vs. direct ask) | Reply rate | 100 sends per variant |
| 3rd | Sequence length (3 vs. 4 touches) | Meeting book rate | 50 completions per variant |
| 4th | Send time (morning vs. afternoon) | Open + reply rate | 100 sends per variant |

Run one test at a time. Only change one variable per test. Require statistical significance before declaring a winner.

---

## Step 4: Generate Document

**If brand config exists:**
- Build a complete HTML document with brand colors, logo, and professional styling
- Use puppeteer to convert HTML to PDF
- Include a table of contents, page numbers, and branded header/footer

**If no brand config:**
- Generate the playbook as a single well-formatted markdown file
- Use headers, tables, and horizontal rules for structure

---

## Step 5: Save Output

Save the file as:
- PDF: `./outbound-playbook-{YYYY-MM-DD}.pdf`
- Markdown: `./outbound-playbook-{YYYY-MM-DD}.md`

Where `{YYYY-MM-DD}` is today's date.

---

## Step 6: Output Summary

After saving, print a summary:

```
Outbound Playbook saved to: {filepath}

Includes:
- {N} persona cards
- {N} channels configured
- {N} email sequences ({total touches} total touches)
- LinkedIn templates
- Weekly cadence for {team size} team
- Tool recommendations ({budget tier})
- KPI dashboard with {N} metrics
- 4-week ramp plan
- A/B testing roadmap
```

---

## Error Handling

| Error | Resolution |
|---|---|
| User skips required inputs | Re-ask specifically for the missing input; do not proceed without ICP, channels, and team size |
| Brand config JSON is malformed | Warn the user, fall back to markdown output |
| Puppeteer not available | Fall back to markdown, inform the user |
| File write fails | Try writing to the home directory instead; report the path |
| User wants to edit after generation | Offer to regenerate specific sections without rebuilding the entire playbook |
