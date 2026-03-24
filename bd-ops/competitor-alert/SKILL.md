---
name: competitor-alert
description: Search for competitor news and post formatted alerts to Slack or Teams. Triggers on phrases like "competitor alert", "monitor competitor news", "check what competitors are doing", "competitor update", "post competitor news to Slack", "track competitor activity", "competitor intelligence alert".
license: MIT
compatibility: Designed for Claude Code
---

# /competitor-alert

Search for recent competitor news, assess significance, and post formatted alerts to Slack or Teams — with suggested responses for your BD team.

## Step 1 — Gather Inputs

Ask the user for the following.

**Required:**
- Competitor name(s) to monitor (one or more)
- Slack or Teams webhook to post alerts to (or check config)

**Optional (ask, don't block on):**
- Keywords to track: `funding` / `pricing` / `launch` / `partnership` (default: all)
- Minimum significance threshold: `critical` / `notable` / `all` (default: `notable`)
- Alert frequency preference (for context — this skill runs on-demand)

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
  "default_channel": "#competitor-intel"
}
```

If no config found, ask:
| Question | Required | Default |
|---|---|---|
| Provider (slack / teams) | Yes | — |
| Webhook URL | Yes | — |
| Default channel (Slack only) | No | `#general` |

After collecting, offer to save to `~/.claude/notification-config.json`. Never display webhook URLs after saving.

If user declines all config: display alerts in terminal. Still save to log.

## Step 3 — Research Each Competitor

For each competitor, run these WebSearch queries:

**Core news searches:**
- `"{competitor}" funding {current month} {current year}`
- `"{competitor}" product launch {current year}`
- `"{competitor}" pricing change`
- `"{competitor}" partnership announcement`
- `"{competitor}" acquisition {current year}`
- `"{competitor}" news {current month} {current year}`

**Tech publication searches:**
- `site:techcrunch.com "{competitor}"`
- `site:venturebeat.com "{competitor}"`
- `site:crunchbase.com "{competitor}"`

**Leadership and strategy:**
- `"{competitor}" CEO OR "leadership change" {current year}`
- `"{competitor}" "new market" OR "expansion" {current year}`

Collect: headline, source URL, publication date, and a 1-2 sentence summary for each result.

## Step 4 — Assess Significance

For each news item found, classify significance:

| Level | Criteria | Default action |
|---|---|---|
| **Critical** | Funding round, acquisition, pricing change, major product launch, CEO/leadership change | Always alert |
| **Notable** | Partnership announced, new market entry, major customer win, feature release | Alert if threshold ≤ notable |
| **Low** | Blog post, minor feature update, conference appearance, hiring post | Skip unless threshold = all |

Deduplicate: if multiple sources cover the same event, pick the most authoritative source.

Skip news older than 30 days unless no recent news found.

## Step 5 — Format Each Alert

For each qualifying news item, format as:

```
🔔 Competitor Update — {competitor name}
Type: {Funding / Launch / Pricing / Partnership / Acquisition / Leadership / Other}
Summary: {2-sentence summary of what happened}
Source: {URL}
Published: {date}
Relevance: {why this matters to your BD — 1 sentence}
Suggested Response: {one action to take}
```

Suggested Response examples by type:
| Type | Suggested response |
|---|---|
| Funding | "Update your battlecard with their new war chest. Reach out to prospects who may be reconsidering." |
| Pricing change | "Pull updated pricing and run a comparison. Alert AEs handling at-risk deals." |
| Major product launch | "Review feature gap against your product. Brief AEs before next competitor conversation." |
| Acquisition | "Assess the acquired company's customer base — are any your prospects or customers?" |
| Leadership change | "Monitor for strategic shift. New leaders often change vendor relationships." |
| Partnership | "Identify overlap with your partner ecosystem. Consider a counter-partnership." |

## Step 6 — Post to Webhook

### Slack (Block Kit)

Post one message per competitor (grouping all alerts for that competitor):

```json
{
  "text": "🔔 Competitor Intel — {competitor}",
  "blocks": [
    { "type": "header", "text": { "type": "plain_text", "text": "🔔 Competitor Intel — {competitor}" }},
    { "type": "section", "text": { "type": "mrkdwn", "text": "*Type:* {type}\n*Summary:* {summary}" }},
    { "type": "section", "fields": [
      { "type": "mrkdwn", "text": "*Source:*\n<{url}|{source_name}>" },
      { "type": "mrkdwn", "text": "*Published:*\n{date}" }
    ]},
    { "type": "section", "text": { "type": "mrkdwn", "text": "*Relevance:* {relevance}\n*Suggested Response:* {action}" }}
  ]
}
```

Post command:
```bash
curl -X POST "{webhook_url}" \
  -H "Content-Type: application/json" \
  -d '{slack_block_kit_json}'
```

### Teams (Adaptive Card)

```json
{
  "type": "message",
  "attachments": [{ "contentType": "application/vnd.microsoft.card.adaptive",
    "content": {
      "type": "AdaptiveCard", "version": "1.4",
      "body": [
        { "type": "TextBlock", "size": "Large", "weight": "Bolder", "text": "🔔 Competitor Update — {competitor}" },
        { "type": "FactSet", "facts": [
          { "title": "Type", "value": "{type}" },
          { "title": "Published", "value": "{date}" },
          { "title": "Source", "value": "{url}" }
        ]},
        { "type": "TextBlock", "text": "{summary}", "wrap": true },
        { "type": "TextBlock", "text": "**Relevance:** {relevance}", "wrap": true },
        { "type": "TextBlock", "text": "**Suggested Response:** {action}", "wrap": true }
      ]
    }
  }]
}
```

Show each alert preview in terminal before posting. Confirm: "Post {n} alerts for {competitor(s)}? (yes/no)"

## Step 7 — Save and Confirm

Append all alerts to `./competitor-alerts-{date}.md`:
```markdown
## {timestamp} — {competitor} — {type}
- Summary: {summary}
- Source: {url}
- Relevance: {relevance}
- Suggested Response: {action}
- Posted to: {provider} {channel}
```

If no alerts found for a competitor: note "No significant news found for {competitor} in the past 30 days."

Confirm to the user:
- Competitors searched
- Alert count per competitor (critical / notable / skipped)
- Where alerts were posted
- Log saved at `./competitor-alerts-{date}.md`

## Error Handling

| Error | Action |
|---|---|
| No news found | "No qualifying news found for {competitor} — try again next week or broaden keywords" |
| Webhook 4xx error | "Webhook returned an error — check the URL in your config"; still save to log |
| No notification config | Display all alerts in terminal |
| News too old (>30 days) | Skip; note "Most recent news for {competitor} is from {date}" |
| Ambiguous company name | Ask: "Did you mean {company A} or {company B}? Add a qualifier like the industry or HQ city." |
| Rate limit on search | Wait and retry; note source |
