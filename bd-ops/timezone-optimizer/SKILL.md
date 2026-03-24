---
name: timezone-optimizer
description: Find the best meeting time for attendees across multiple timezones. Triggers on phrases like "find a meeting time", "timezone overlap", "best time for global team", "schedule across timezones", "what time works for NYC and London", "meeting time for distributed team", "timezone calculator for meeting".
license: MIT
compatibility: Designed for Claude Code
---

# /timezone-optimizer

Calculate the optimal meeting time slots for attendees across multiple timezones — no external API needed, pure timezone math with ranked options and a ready-to-copy time announcement.

## Step 1 — Gather Inputs

Ask the user for the following.

**Required:**
- List of attendees with their locations or timezones (free text: "Alice in NYC, Bob in London, Chen in Singapore")

**Optional (ask, don't block on):**
- Meeting duration (default: 30 minutes)
- Preferred day(s) of week (e.g., "Tuesday or Wednesday")
- Business hours override per person (default: 9am–6pm local)
- Number of options to generate (default: 3)

## Step 2 — Parse Locations to Timezones

Map common city names and regions to IANA timezone strings:

| City / Region | IANA Timezone |
|---|---|
| New York / NYC / Eastern US | America/New_York |
| Los Angeles / LA / Pacific US | America/Los_Angeles |
| Chicago / Central US | America/Chicago |
| Denver / Mountain US | America/Denver |
| London / UK / GMT | Europe/London |
| Paris / Berlin / Central Europe / CET | Europe/Paris |
| Amsterdam / Brussels | Europe/Amsterdam |
| Stockholm / Copenhagen | Europe/Stockholm |
| Moscow | Europe/Moscow |
| Dubai / UAE | Asia/Dubai |
| Mumbai / India / IST | Asia/Kolkata |
| Singapore / SGT | Asia/Singapore |
| Shanghai / Beijing / China | Asia/Shanghai |
| Tokyo / Japan / JST | Asia/Tokyo |
| Sydney / Melbourne / Australia East | Australia/Sydney |
| Auckland / New Zealand | Pacific/Auckland |
| São Paulo / Brazil | America/Sao_Paulo |
| Toronto / Canada East | America/Toronto |
| Vancouver / Canada West | America/Vancouver |

If a city is ambiguous or not in the list: ask the user to clarify or provide a UTC offset (e.g., "UTC+5:30").

Parse each attendee entry from the free-text input:
- Format: `{Name} in {City}` or `{Name} ({timezone})`
- Extract name and timezone for each person
- If no name given, label as "Attendee 1", "Attendee 2", etc.

## Step 3 — Find Overlapping Windows

For the date range covering the next 5 business days (or user-specified days):

1. For each attendee, define their business hours window in UTC:
   - Default: 9am–6pm in their local timezone → convert to UTC
   - Account for DST if applicable (use standard offset for the target date)

2. Find the intersection of all attendees' business hours in UTC:
   - This is the "full overlap" window where everyone is in business hours
   - If intersection is ≥ meeting duration: this is an ideal slot

3. If no full overlap exists:
   - Find the window with maximum coverage (fewest people outside business hours)
   - Compute an "inconvenience score" per slot: penalize early morning (<8am local) and late evening (>7pm local)
   - Score formula: 1 point per person in business hours, -0.5 per person in 7pm–9pm, -1 per person outside all reasonable hours

4. Generate N recommended slots (default: 3):
   - Spaced at least 1 business day apart
   - Within the next 5 business days
   - Prefer full-overlap slots first, then partial with highest coverage

## Step 4 — Format Output

For each recommended slot, show a table of local times per attendee:

```
Option 1: {Weekday, Date} at {time} UTC
Convenience score: {X/Y attendees in business hours} ({pct}%)

| Attendee | Location | Local Time | In Business Hours? |
|---|---|---|---|
| Alice | New York | 10:00 AM EST | ✓ |
| Bob | London | 3:00 PM GMT | ✓ |
| Chen | Singapore | 11:00 PM SGT | ✗ (late evening) |

---

Option 2: ...
```

If convenience score < 50% for all options: flag clearly:
```
⚠️ No good overlap found — all options require some attendees to meet outside business hours.
Consider scheduling async: record a Loom, use an async tool like Notion or Slack, or split into two separate meetings.
```

## Step 5 — Generate Time Announcement

Generate a ready-to-copy time announcement for each top option:

```
📅 Meeting scheduled for {Weekday, Date} at {time} UTC

That's:
• {time} for New York (Alice)
• {time} for London (Bob)
• {time} for Singapore (Chen)

Video link: [add your link]
Calendar invite: [send to all]
```

## Step 6 — Save Output

Save to `./timezone-options-{date}.md` with:
- All attendees and their timezones
- All N options with full tables
- Recommended best option (highest convenience score)
- Ready-to-copy announcement for the top option

Confirm to the user:
- Number of options generated
- Best option and its convenience score
- File saved location

## Error Handling

| Error | Action |
|---|---|
| City not recognized | Ask: "What timezone is {name} in? (e.g., UTC+5:30 or America/Chicago)" |
| All options < 50% convenience | Flag async alternatives; still show the best available options |
| Only 1-2 attendees | Works fine; note "With only {n} attendees, finding overlap is straightforward" |
| Requested day has no business overlap | Try adjacent days; note which days were checked |
| Duration longer than overlap window | Note "The {X}-minute overlap is shorter than your {Y}-minute meeting" and suggest shortening |
| DST ambiguity | Use standard offset for the month; note if DST changes within the week |
