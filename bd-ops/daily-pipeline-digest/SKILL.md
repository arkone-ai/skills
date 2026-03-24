---
name: daily-pipeline-digest
description: Generate and post a daily BD pipeline digest to Slack or email. Triggers on phrases like "daily pipeline digest", "BD morning report", "pipeline summary for today", "send daily deal update", "what happened yesterday in the pipeline", "daily standup report", "post pipeline digest to Slack".
license: MIT
compatibility: Designed for Claude Code
---

# /daily-pipeline-digest

Generate a structured daily BD digest — what happened yesterday, what's scheduled today, at-risk alerts, and top action items — and post it to Slack, Teams, or email.

## Step 1 — Gather Inputs

No required inputs at runtime. The skill runs on its own.

**Optional (ask, don't block on):**
- Slack channel or email recipient list override
- Time period to cover (default: yesterday's activity + today's schedule)
- CRM filter: specific team or pipeline
- Whether to include the pipeline snapshot section

## Step 2 — Notification Config Discovery

Check for notification configuration in this order:

1. `SLACK_WEBHOOK_URL` env var → provider is Slack
2. `TEAMS_WEBHOOK_URL` env var → provider is Microsoft Teams
3. `~/.claude/notification-config.json`
4. `~/.claude/email-config.json` as fallback
5. Ask the user

Notification config format:
```json
{
  "provider": "slack",
  "webhook_url": "https://hooks.slack.com/services/xxx/yyy/zzz",
  "default_channel": "#bd-digest"
}
```

Supported providers: `slack`, `teams`, `email`

If no config found, ask:
| Question | Required | Default |
|---|---|---|
| Provider (slack / teams / email) | Yes | — |
| Webhook URL or email address | Yes | — |
| Default channel (Slack only) | No | `#general` |

After collecting, offer to save to `~/.claude/notification-config.json`. Never display webhook URLs after saving.

## Step 3 — CRM Config Discovery

Check for existing CRM configuration in this order:

1. **Environment variables** (check in order):
   - `HUBSPOT_API_KEY` → provider is HubSpot
   - `SALESFORCE_ACCESS_TOKEN` + `SALESFORCE_INSTANCE_URL` → provider is Salesforce
   - `PIPEDRIVE_API_KEY` → provider is Pipedrive
2. **Global config** — `~/.claude/crm-config.json`
3. **No CRM available** — ask the user for a brief rundown to format into the digest

CRM config format:
```json
{
  "provider": "hubspot",
  "api_key": "pat-xxxx",
  "instance_url": "",
  "default_pipeline": "default"
}
```

If no CRM configured: ask the user "What happened yesterday and what's scheduled today?" and format their answer into the digest structure.

## Step 4 — Pull CRM Data

Pull the following data points from CRM:

**Yesterday's activity (deals modified in last 24 hours):**

HubSpot:
```
POST https://api.hubapi.com/crm/v3/objects/deals/search
{ "filterGroups": [{ "filters": [{ "propertyName": "hs_lastmodifieddate", "operator": "GTE", "value": "{yesterday_ms}" }] }],
  "properties": ["dealname", "dealstage", "amount", "closedate", "hubspot_owner_id", "hs_deal_stage_probability"],
  "limit": 50 }
```

Salesforce:
```
GET .../query?q=SELECT Id,Name,StageName,Amount,CloseDate,OwnerId,LastModifiedDate FROM Opportunity WHERE LastModifiedDate >= YESTERDAY ORDER BY LastModifiedDate DESC LIMIT 50
```

Pipedrive:
```
GET https://api.pipedrive.com/v1/deals?status=open&api_token={api_key}&limit=100
(filter client-side for update_time >= yesterday)
```

**Today's follow-ups (deals with next step date = today):**
- HubSpot: search deals where `hs_next_step` date = today
- Salesforce: `WHERE CloseDate = TODAY`
- Pipedrive: filter for `expected_close_date = today`

**At-risk deals:**
- Stale > 14 days: `hs_lastmodifieddate < {14_days_ago_ms}` (HubSpot)
- Overdue next steps: deals where `next_activity_date < today`
- No activity in 7 days

**Pipeline snapshot:**
- Total open pipeline value
- Deals closing this week (next 7 days)
- Deals closing this month (next 30 days)
- Deal count by stage

## Step 5 — Build the Digest

Compose the digest with these sections:

### 1. Yesterday's Highlights
List deals that had stage changes, meetings held, wins, and losses. Format as bullet points:
- 🏆 Won: {company} — ${amount}
- 🔄 Advanced: {company} moved from {old_stage} → {new_stage}
- 🔴 Lost: {company} — ${amount} (reason if available)
- 📞 Meeting held: {company} (from calendar/CRM notes)

### 2. Today's Schedule
- Meetings/demos today
- Follow-ups due today (deals with next_step_date = today)

### 3. At-Risk Alerts
- ⚠️ Stale deals (no activity > 14 days): list with days since last activity
- ⏰ Overdue next steps: deals where next action is past due
- 🔕 Gone quiet (no activity in 7 days)

### 4. Pipeline Snapshot
| Metric | Value |
|---|---|
| Total pipeline | ${total_value} |
| Closing this week | ${week_value} ({count} deals) |
| Closing this month | ${month_value} ({count} deals) |

### 5. Top 3 Action Items
Auto-derive from data:
1. Deal most at risk with highest value → "Follow up with {company} — {days} days stale, ${amount}"
2. Deal closing soonest with no recent activity → "Prepare for {company} close — {days} to close date"
3. Deal with overdue next step → "Complete overdue next step for {company}"

## Step 6 — Format for Channel

### Slack (Block Kit)

```json
{
  "text": "📊 BD Digest — {Day, Date}",
  "blocks": [
    { "type": "header", "text": { "type": "plain_text", "text": "📊 BD Digest — {Day, Date}" }},
    { "type": "section", "text": { "type": "mrkdwn", "text": "*Yesterday's Highlights*\n{bullets}" }},
    { "type": "divider" },
    { "type": "section", "text": { "type": "mrkdwn", "text": "🗓️ *Today's Schedule*\n{bullets}" }},
    { "type": "divider" },
    { "type": "section", "text": { "type": "mrkdwn", "text": "⚠️ *At-Risk Alerts*\n{bullets}" }},
    { "type": "divider" },
    { "type": "section", "fields": [
      { "type": "mrkdwn", "text": "*Total Pipeline*\n${total}" },
      { "type": "mrkdwn", "text": "*Closing This Week*\n${week} ({n} deals)" }
    ]},
    { "type": "section", "text": { "type": "mrkdwn", "text": "✅ *Top Actions*\n1. {action1}\n2. {action2}\n3. {action3}" }}
  ]
}
```

### Teams (Adaptive Card)

```json
{
  "type": "message",
  "attachments": [{ "contentType": "application/vnd.microsoft.card.adaptive",
    "content": {
      "type": "AdaptiveCard", "version": "1.4",
      "body": [
        { "type": "TextBlock", "size": "Large", "weight": "Bolder", "text": "📊 BD Digest — {Day, Date}" },
        { "type": "TextBlock", "text": "**Yesterday's Highlights**\n{bullets}", "wrap": true },
        { "type": "TextBlock", "text": "🗓️ **Today's Schedule**\n{bullets}", "wrap": true },
        { "type": "TextBlock", "text": "⚠️ **At-Risk**\n{bullets}", "wrap": true },
        { "type": "FactSet", "facts": [
          { "title": "Total Pipeline", "value": "${total}" },
          { "title": "Closing This Week", "value": "${week}" }
        ]},
        { "type": "TextBlock", "text": "✅ **Top Actions**\n{actions}", "wrap": true }
      ]
    }
  }]
}
```

### Email (HTML fallback)

Subject: `BD Digest — {Day, Date}`
Plain HTML with the same five sections, one `<h2>` per section.

## Step 7 — Post and Save

Post to configured channel/email.

Show preview to user and confirm: "Post this digest to {channel}? (yes/no)"

Save to `./pipeline-digest-{date}.md` (append if file exists — running log).

Confirm to the user:
- Sections included in digest
- Where it was posted
- Record count for each section
- Log entry saved

## Error Handling

| Error | Action |
|---|---|
| No notification config | Display digest in terminal; still save to log |
| No CRM config | Ask user for brief rundown; format into digest manually |
| Webhook 4xx error | "Webhook returned an error — check the URL in your config" |
| No deals found | Post digest with "No activity found for {date}" in highlights section |
| CRM 401 | "CRM credentials expired — re-enter your API key" |
| CRM 429 | Wait 5 seconds and retry once |
