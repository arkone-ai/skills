---
name: event-scout
description: Research and curate a list of industry events for BD, speaking, and sponsorship. Triggers on phrases like "find events", "conference list", "industry events", "events to attend", "speaking opportunities", "event scouting", "trade shows", "summit schedule".
license: MIT
compatibility: Designed for Claude Code
---

# /event-scout

Research industry events matching your criteria and produce a curated list with details, relevance scores, speaking/sponsor notes, and action items.

## Step 1 — Gather Inputs

Ask the user for the following before proceeding.

**Required:**
- Industry or vertical (e.g., "B2B SaaS", "fintech", "DevTools", "healthcare IT")
- Region or geography (e.g., "North America", "Europe", "global", "US West Coast")
- Timeframe (e.g., "next 6 months", "Q2-Q3 2026", "rest of 2026")

**Optional (ask, don't block on):**
- Event type filter: conference / meetup / trade show / summit / webinar (default: all)
- Budget range for attending (helps filter ticket prices)
- Company stage: startup / growth / enterprise (helps prioritize event size and type)
- Specific topics of interest (e.g., "AI", "developer tools", "payments")
- Number of events to find (default: 15, max: 40)

## Step 2 — Research Events

Use WebSearch to find events matching the criteria. Run multiple searches from different angles:

**Search queries to try:**
1. `"{industry}" conference {year} {region}` (e.g., "B2B SaaS conference 2026 North America")
2. `"{industry}" summit {timeframe}`
3. `"{topic}" trade show {year}`
4. `best {industry} events {year}` (finds curated lists)
5. `"{industry}" meetup {city or region} {year}`
6. For specific orgs: `SaaStr`, `Web Summit`, `Money20/20`, `AWS re:Invent`, `Gartner`, etc. (tailor to industry)

For each search, extract event names, dates, locations, and organizer sites. Then use WebFetch on event websites to pull more detail.

## Step 3 — Gather Event Details

For each event found, gather:

| Field | What to collect |
|---|---|
| Event name | Full official name |
| Organizer | Company or organization running it |
| Dates | Specific dates, or "TBD" / approximate month |
| Location | City + country (or "Virtual" / "Hybrid") |
| Attendance tier | Small (<500) / Medium (500-5K) / Large (>5K) |
| Audience profile | Who attends (role types, company types, seniority) |
| Speaking opportunities | Yes/No — if yes, submission deadline if found |
| Sponsor opportunities | Yes/No — estimated cost tier (low <$5K / mid $5-25K / high >$25K) |
| Ticket price range | General admission price range |
| Website URL | Official event URL |
| Relevance score | 1-5 (1 = tangential, 5 = perfect fit) |
| Relevance rationale | 1 sentence explaining the score |

## Step 4 — Score and Prioritize

Assign a relevance score (1-5) for each event based on:
- Audience match: are their attendees your ICP or decision-makers? (+2 if yes)
- Topic alignment: is the agenda focused on your industry/space? (+1 if yes)
- Geography fit: is it in the user's target region? (+1 if yes)
- Stage fit: is event size appropriate for company stage? (+1 if yes)
- Opportunity: does it have speaking or sponsor opportunities? (bonus signal)

Score 4-5 = high priority (attend + consider speaking/sponsoring)
Score 3 = medium (attend for pipeline if budget allows)
Score 1-2 = low (skip or attend only if local/free)

## Step 5 — Build the Output

### Events Table (all events, sorted by date ascending)

| # | Event | Dates | Location | Size | Relevance | Speaking | Sponsor |
|---|---|---|---|---|---|---|---|
| 1 | [name] | [dates] | [location] | [tier] | [score]/5 | Yes/No | Yes/No |
| ... | | | | | | | |

### High-Priority Event Profiles (score 4-5 only)

For each high-relevance event, generate a detailed entry:

**[Event Name]**
- Organizer: [name]
- Dates: [dates] | Location: [location] | Attendance: [tier]
- Audience: [who attends]
- Why attend: [1-2 sentences on fit]
- Speaking: [deadline, topic focus, how to apply] or "No speaking program"
- Sponsorship: [cost tier, benefits, how to inquire] or "No sponsor packages"
- Ticket: [price range]
- Website: [URL]

### Action Items

Organized by urgency:

**Submit to speak (deadline soonest first):**
- [Event name] — speaking submission deadline: [date] — topic fit: [notes]

**Book early (early bird or limited booth space):**
- [Event name] — early registration closes: [date]

**Attend for pipeline (high value, lower commitment):**
- [Event names] — good for networking with [ICP type]

**Skip or deprioritize:**
- [Event names] — relevance score [1-2] because [reason]

## Step 6 — Save and Confirm

Save to `./event-scout-{date}.md` (date = YYYY-MM-DD).

Confirm to the user:
- Total events found and number at each relevance level
- Number of speaking opportunities found
- Nearest upcoming deadline (speaking submission or early bird)
- Any events not found due to insufficient public data

## Error Handling

| Error | Action |
|---|---|
| Industry too broad | Ask: "Can you narrow the industry? (e.g., 'enterprise SaaS' rather than 'software')" |
| No events found in timeframe | Expand search to adjacent industries or extended timeframe; notify user |
| Event date not found | Mark as "Date TBD" and include website for user to check |
| Event website blocked/403 | Use search snippet data; note "limited info — check website directly" |
| Too many events returned | Apply relevance filter: only include score ≥3 unless user asks for more |
