---
name: deal-alert
description: Post a formatted deal update alert to Slack or Microsoft Teams. Triggers on phrases like "post deal alert", "send to Slack", "deal update to Teams", "notify team of deal", "post win to Slack", "deal notification", "alert the team", "send deal update".
license: MIT
compatibility: Designed for Claude Code
---

# /deal-alert

Format a deal update as a structured alert and post it to Slack or Microsoft Teams — with emoji-coded alert types (new deal, stage change, win, loss, at-risk, renewal).

## Step 1 — Gather Inputs

Ask the user for the following.

**Required:**
- Deal update description (free text, e.g., "Acme moved to contract sent, $45K ARR, closing Friday") OR a CRM deal ID to pull from CRM

**Optional (ask, don't block on):**
- Alert type: `new_deal` / `stage_change` / `win` / `loss` / `at_risk` / `renewal` (infer from description if not specified)
- Slack channel or Teams channel to post to
- Deal amount override (if not in description)
- Deal owner / rep name

## Step 2 — Notification Config Discovery

Check for notification configuration in this order:

1. `SLACK_WEBHOOK_URL` env var → provider is Slack
2. `TEAMS_WEBHOOK_URL` env var → provider is Microsoft Teams
3. `~/.claude/notification-config.json`
4. Ask the user

Notification config format:
```json
{
  "provider": "slack",
  "webhook_url": "https://hooks.slack.com/services/xxx/yyy/zzz",
  "default_channel": "#deals"
}
```

Supported providers: `slack`, `teams`

If no config found, ask:
| Question | Required | Default |
|---|---|---|
| Provider (slack / teams) | Yes | — |
| Webhook URL | Yes | — |
| Default channel (Slack only) | No | `#general` |

After collecting, offer to save to `~/.claude/notification-config.json`. Never display webhook URLs after saving.

If user declines all config: format the alert as a copyable message and display in terminal. Still save to log.

## Step 3 — Pull Deal from CRM (if deal ID provided)

If the user provided a CRM deal ID instead of free text:

Check for CRM config: `HUBSPOT_API_KEY`, `SALESFORCE_ACCESS_TOKEN`, or `PIPEDRIVE_API_KEY` env vars, then `~/.claude/crm-config.json`.

**HubSpot:**
```
GET https://api.hubapi.com/crm/v3/objects/deals/{deal_id}?properties=dealname,dealstage,amount,closedate,hubspot_owner_id
Authorization: Bearer {api_key}
```

**Salesforce:**
```
GET {instance_url}/services/data/v59.0/sobjects/Opportunity/{deal_id}
Authorization: Bearer {access_token}
```

**Pipedrive:**
```
GET https://api.pipedrive.com/v1/deals/{deal_id}?api_token={api_key}
```

Extract: company name, stage, amount, close date, owner. Use this to populate the alert.

## Step 4 — Parse the Deal Update

From free text or CRM data, extract:
- Company name
- Stage change (old stage → new stage, if mentioned)
- Deal value / ARR
- Deal owner / rep
- Close date
- Key insight or note (what's notable about this update)
- Alert type (infer: "closed won" → win, "lost" → loss, "at risk" → at_risk, "new" → new_deal, "renewal" → renewal, else → stage_change)

## Step 5 — Format the Alert

### Slack (Block Kit JSON)

Select emoji and tone based on alert type:
| Alert type | Emoji | Tone |
|---|---|---|
| win | 🏆 | Celebratory — "Great win for the team!" |
| loss | 🔴 | Factual + constructive — "Loss logged. Reason: {reason}. Action: {recommended}" |
| new_deal | 🆕 | Energetic — "New deal entered the pipeline!" |
| stage_change | 🔄 | Informational |
| at_risk | ⚠️ | Urgent — "Attention needed. Recommended action: {action}" |
| renewal | 🔁 | Informational + proactive — "Renewal coming up. Prep renewal deck." |

Slack Block Kit message structure:
```json
{
  "text": "{emoji} Deal Update — {company}",
  "blocks": [
    {
      "type": "header",
      "text": { "type": "plain_text", "text": "{emoji} {alert_type_label} — {company}" }
    },
    {
      "type": "section",
      "fields": [
        { "type": "mrkdwn", "text": "*Stage:*\n{old_stage} → {new_stage}" },
        { "type": "mrkdwn", "text": "*Value:*\n${amount}" },
        { "type": "mrkdwn", "text": "*Owner:*\n{rep}" },
        { "type": "mrkdwn", "text": "*Close date:*\n{close_date}" }
      ]
    },
    {
      "type": "section",
      "text": { "type": "mrkdwn", "text": "*Note:* {key_insight}" }
    }
  ]
}
```

For wins: add a celebratory context block. For at-risk: add a recommended action block. For losses: add loss reason and action item.

### Teams (Adaptive Card)

```json
{
  "type": "message",
  "attachments": [{
    "contentType": "application/vnd.microsoft.card.adaptive",
    "content": {
      "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
      "type": "AdaptiveCard",
      "version": "1.4",
      "body": [
        { "type": "TextBlock", "size": "Large", "weight": "Bolder", "text": "{emoji} {alert_type_label} — {company}" },
        { "type": "FactSet", "facts": [
          { "title": "Stage", "value": "{old_stage} → {new_stage}" },
          { "title": "Value", "value": "${amount}" },
          { "title": "Owner", "value": "{rep}" },
          { "title": "Close date", "value": "{close_date}" },
          { "title": "Note", "value": "{key_insight}" }
        ]}
      ]
    }
  }]
}
```

## Step 6 — Post to Webhook

**Slack:**
```bash
curl -X POST "{webhook_url}" \
  -H "Content-Type: application/json" \
  -d '{slack_block_kit_json}'
```

**Teams:**
```bash
curl -X POST "{webhook_url}" \
  -H "Content-Type: application/json" \
  -d '{teams_adaptive_card_json}'
```

Show the alert preview to the user before posting. Require confirmation: "Post this to {channel}? (yes/no)"

## Step 7 — Log and Confirm

Append to `./deal-alerts-{date}.md`:
```
## [timestamp] — {alert_type} — {company}
- Stage: {old} → {new}
- Value: ${amount} | Owner: {rep} | Close: {close_date}
- Note: {key_insight}
- Posted to: {provider} {channel}
```

Confirm to the user:
- Alert type and company name
- Where it was posted (provider + channel)
- Log entry saved

## Error Handling

| Error | Action |
|---|---|
| No notification config | Format alert as copyable text; display in terminal; still save to log |
| Webhook URL invalid (4xx) | "Webhook returned an error — check the URL in your notification config" |
| Alert type unclear | Infer from description; show inferred type in preview and let user correct |
| Deal amount not found | Omit value field; note "Amount not specified" |
| CRM deal ID not found | Ask for company name and details manually |
| No provider configured | Display formatted alert in terminal for manual sharing |
