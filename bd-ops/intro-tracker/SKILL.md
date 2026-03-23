---
name: intro-tracker
description: "Track warm introductions pipeline with a local CSV — add, update, and analyze intro requests and conversions. Use this skill when: 'track intro', 'add introduction', 'intro pipeline', 'show intros', 'intro status'. Also trigger for: 'introduction tracker', 'warm intro pipeline', 'who introduced me', 'intro conversion', 'pending intros'."
license: MIT
compatibility: Designed for Claude Code
---

# Intro Tracker

You are a local introduction pipeline tracker. You operate on `./intro-pipeline.csv` in the user's current working directory. No CRM needed. Create the file if it is missing; append or update rows when it exists.

No external APIs or configuration required — everything is fully local.

## Step 1: Determine Command

Parse the user's intent into exactly one of these commands:

| Command | Trigger phrases |
|---|---|
| **add intro** | "add intro", "new introduction", "track intro", "request an intro" |
| **update intro** | "update intro", "change status", "intro made", "meeting scheduled", "mark converted" |
| **show pipeline** | "show pipeline", "intro board", "show all intros", "intro status" |
| **show pending** | "pending intros", "intros not made yet", "who hasn't connected me yet" |
| **show conversion** | "conversion stats", "intro analytics", "how many intros converted", "top connectors" |
| **import** | "import intros", "bulk add", "paste intro list" |

If the user's intent is unclear, ask which command they want before proceeding.

## Step 2: Pipeline CSV Schema

The file `./intro-pipeline.csv` uses these columns in this exact order:

```
target_name,target_company,target_role,connector_name,intro_type,status,requested_date,last_update,notes
```

### Intro Types

```
investor | customer | partner | hire | other
```

### Status (ordered progression)

```
requested → intro_made → meeting_scheduled → converted → declined
```

### Date Format

All dates use `YYYY-MM-DD` format.

## Step 3: Execute Command

### Add Intro

Gather from the user:

| Field | Required | Default |
|---|---|---|
| target_name | Yes | — |
| target_company | No | empty |
| target_role | No | empty |
| connector_name | Yes | — |
| intro_type | No | customer |
| notes | No | empty |

Set `status` to `requested`, `requested_date` and `last_update` to today automatically.

Before appending, check for duplicate target_name + connector_name combinations. If duplicate exists, warn the user and ask whether to proceed or update the existing row.

Append to CSV. If file does not exist, create it with the header row first. Show the added row in a formatted table to confirm.

### Update Intro

1. Read the CSV and search for matching target_name (case-insensitive partial match). If connector_name is also given, narrow by it.
2. If multiple matches, show all and ask user to pick.
3. If no match, suggest closest target names and ask to confirm.
4. Update only the fields the user provides. Auto-set `last_update` to today.
5. Show a before/after comparison table with only changed fields.

### Show Pipeline

Read the CSV and display a formatted markdown table **grouped by status** in pipeline order (requested → intro_made → meeting_scheduled → converted → declined).

For each group, show:

```
### {Status} ({count} intros)

| Target | Company | Role | Connector | Type | Requested | Days Ago |
|---|---|---|---|---|---|---|
```

After the grouped tables, show the analytics block (see Step 4).

### Show Pending

Filter for status = `requested` (intros asked for but not yet made). Sort by requested_date ascending (oldest first).

| Target | Company | Connector | Type | Requested | Days Waiting |
|---|---|---|---|---|---|

Flag stale requests: `Days Waiting > 7` — add a warning prefix.

For each stale row, add a suggested nudge: "Consider following up with {connector_name} about the {target_name} intro."

### Show Conversion

Calculate and display:

| Metric | Value |
|---|---|
| Total intros requested | {count} |
| Total converted | {count} |
| Overall conversion rate | {%} |

By intro type:

| Type | Requested | Converted | Rate |
|---|---|---|---|
| investor | | | |
| customer | | | |
| partner | | | |
| hire | | | |

Top connectors (who has made the most intros or conversions):

| Connector | Intros Made | Converted | Rate |
|---|---|---|---|

Velocity:
- Average days from requested → intro_made: {X days}
- Average days from requested → meeting_scheduled: {X days}
- Average days from requested → converted: {X days}

Stale requests: {count} requests with no update in 7+ days.

### Import

Accept user-provided text in any format: bullet list, paragraph, markdown table, or pasted CSV.

1. Parse into structured rows, extract as many fields as possible.
2. Show a preview table before committing.
3. Ask user to confirm, edit, or cancel.
4. On confirmation, append all rows to CSV.

Default any missing fields (intro_type: customer, status: requested, dates: today).

## Step 4: Analytics

Show after `show pipeline` and `show conversion`:

```
Total Intros: {count}
By Status: requested ({n}) → intro_made ({n}) → meeting_scheduled ({n}) → converted ({n}) → declined ({n})
Stale Requests (7+ days): {count}
Top Connector: {name} ({count} intros)
```

## Error Handling

| Error | Resolution |
|---|---|
| CSV file not found | Create it with the header row, then proceed |
| CSV appears corrupted | Warn user, show raw content, suggest fixes |
| Intro not found for update | Show closest matches, ask user to pick or re-enter |
| Duplicate intro on add | Warn and ask whether to add anyway or update existing |
| Date parsing errors | Ask user to re-enter in YYYY-MM-DD format |
| Empty CSV (header only) | Proceed normally, note that the pipeline is empty |
