---
name: renewal-reminder
description: Pull upcoming contract renewals from CRM and send alerts to Slack or email. Triggers on phrases like "renewal reminder", "check upcoming renewals", "contract renewals this quarter", "alert me about renewals", "renewal pipeline", "accounts renewing soon", "send renewal alerts".
license: MIT
compatibility: Designed for Claude Code
---

# /renewal-reminder

Pull contracts or deals with upcoming renewal dates from CRM, generate formatted renewal alerts with account health signals and recommended actions, and post to Slack or email.

## Step 1 — Gather Inputs

Ask the user for the following.

**Required:**
- None required at runtime — the skill pulls from CRM automatically

**Optional (ask, don't block on):**
- Days before renewal to alert (default: 90, 60, and 30 days — show all three buckets)
- Specific account(s) to check (or pull all from CRM)
- Slack webhook or email recipient override
- Upsell opportunity notes to include per account
- Account health indicator (if not in CRM)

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
  "default_channel": "#renewals"
}
```

After collecting, offer to save to `~/.claude/notification-config.json`. Never display webhook URLs after saving.

If no config found: display renewal report in terminal. Still save to file.

## Step 3 — CRM Config Discovery

Check for existing CRM configuration in this order:

1. **Environment variables** (check in order):
   - `HUBSPOT_API_KEY` → provider is HubSpot
   - `SALESFORCE_ACCESS_TOKEN` + `SALESFORCE_INSTANCE_URL` → provider is Salesforce
   - `PIPEDRIVE_API_KEY` → provider is Pipedrive
2. **Global config** — `~/.claude/crm-config.json`
3. **No CRM available** — accept a CSV of accounts with renewal dates

CRM config format:
```json
{
  "provider": "hubspot",
  "api_key": "pat-xxxx",
  "instance_url": "",
  "default_pipeline": "default"
}
```

If no CRM: ask the user to provide account renewal data as a CSV or paste it directly.

## Step 4 — Pull Renewal Data

Calculate the alert window: today through today + 90 days.

**HubSpot:**
```
POST https://api.hubapi.com/crm/v3/objects/deals/search
{
  "filterGroups": [{
    "filters": [
      { "propertyName": "closedate", "operator": "GTE", "value": "{today_ms}" },
      { "propertyName": "closedate", "operator": "LTE", "value": "{90_days_ms}" },
      { "propertyName": "dealstage", "operator": "IN", "values": ["closedwon", "renewalpending"] }
    ]
  }],
  "properties": ["dealname", "amount", "closedate", "hubspot_owner_id", "hs_lastmodifieddate", "hs_deal_stage_probability"],
  "limit": 100
}
```

Also check for a `renewal_date` custom property if available.

**Salesforce:**
```
GET {instance_url}/services/data/v59.0/query?q=SELECT Id,Name,Amount,CloseDate,AccountId,OwnerId,LastModifiedDate FROM Opportunity WHERE CloseDate >= TODAY AND CloseDate <= N_DAYS_FROM_NOW(90) AND StageName = 'Closed Won' ORDER BY CloseDate ASC LIMIT 200
Authorization: Bearer {access_token}
```

**Pipedrive:**
```
GET https://api.pipedrive.com/v1/deals?status=won&api_token={api_key}&limit=100
(filter client-side for expected_close_date within 90 days)
```

If specific accounts requested: add a filter by account/company name.

## Step 5 — Enrich Each Renewal

For each renewal found, gather:
- Account name
- Renewal value (deal amount)
- Renewal date
- Days until renewal
- Account owner (rep name from CRM)
- Last activity date (to derive health signal)
- Open notes or next steps from CRM (if available)
- Upsell opportunity notes (from user input or CRM custom field)

**Derive health signals:**
| Signal | Condition | Label |
|---|---|---|
| Green | Last activity < 30 days, no negative notes | 💚 Healthy |
| Yellow | Last activity 30-60 days, or few notes | 🟡 Needs attention |
| Red | Last activity > 60 days, or no activity found | 🔴 At risk |
| Unknown | No activity data available | ⬜ Review needed |

**Recommended actions by days until renewal:**
| Days | Actions |
|---|---|
| ≤ 30 | "Send renewal proposal now", "Schedule executive check-in", "Confirm payment process" |
| 31–60 | "Schedule EBR / business review", "Prepare renewal deck", "Identify expansion opportunity" |
| 61–90 | "Book a check-in call", "Share success summary / QBR", "Flag any risk factors to CSM" |

## Step 6 — Format Alerts

Group renewals by urgency bucket: 🔴 30 days, 🟡 60 days, 🟢 90 days.

### Slack (Block Kit)

Post one Block Kit message with all renewals grouped by urgency:

```json
{
  "text": "🔄 Renewal Reminders — {date}",
  "blocks": [
    { "type": "header", "text": { "type": "plain_text", "text": "🔄 Renewal Reminders — {date}" }},
    { "type": "section", "text": { "type": "mrkdwn", "text": "🔴 *Renewing in ≤30 days*" }},
    { "type": "section", "fields": [
      { "type": "mrkdwn", "text": "*{account}*\n${value} — {date} ({days} days)\nHealth: {health}\nOwner: {rep}" },
      { "type": "mrkdwn", "text": "*Actions:*\n{recommended_actions}" }
    ]},
    { "type": "divider" },
    { "type": "section", "text": { "type": "mrkdwn", "text": "🟡 *Renewing in 31–60 days*\n{entries}" }},
    { "type": "section", "text": { "type": "mrkdwn", "text": "🟢 *Renewing in 61–90 days*\n{entries}" }}
  ]
}
```

For each account entry: account name, renewal value, renewal date, days remaining, health signal, owner, and top action.

### Email (HTML)

Subject: `Renewal Reminders — {date}`

HTML email with three sections (🔴 / 🟡 / 🟢), each as a table with the same fields.

Show preview to user. Confirm: "Post renewal alerts for {n} accounts? (yes/no)"

## Step 7 — Save and Confirm

Save renewal list to `./renewal-reminders-{date}.md`:
```markdown
# Renewal Reminders — {date}

## 🔴 Renewing ≤30 Days
| Account | Value | Renewal Date | Days | Health | Owner | Actions |
|---|---|---|---|---|---|---|
| {account} | ${value} | {date} | {days} | {health} | {rep} | {actions} |

## 🟡 Renewing 31–60 Days
...

## 🟢 Renewing 61–90 Days
...
```

Confirm to the user:
- Total renewals found
- Count per urgency bucket
- Where alerts were posted
- File saved location

## Error Handling

| Error | Action |
|---|---|
| No CRM configured | Accept CSV or pasted renewal data; format into alert structure |
| No renewals found in window | "No renewals found in the next 90 days" — offer to extend the window |
| CRM 401 | "CRM credentials expired — re-enter your API key" |
| CRM 429 | Wait 5 seconds and retry once |
| Renewal date field missing | Look for alternative date fields (closedate, contract_end_date); ask if not found |
| Webhook 4xx error | Display formatted report in terminal; still save to file |
| Account health unknown | Label as "⬜ Review needed" — do not guess |
