---
name: proposal-tracker
description: Check the signing status of sent proposals and e-sign documents. Triggers on phrases like "check proposal status", "has the contract been signed", "proposal tracker", "check signing status", "who has signed the NDA", "check all open envelopes", "follow up on unsigned proposals".
license: MIT
compatibility: Designed for Claude Code
---

# /proposal-tracker

Check the current signing status of all tracked e-sign documents, display a status board, flag stale envelopes, and optionally post status change alerts to Slack or Teams.

## Step 1 — Gather Inputs

Ask the user for the following.

**Required:**
- None required — "check all" mode by default (reads from `./esign-log.md`)

**Optional (ask, don't block on):**
- Specific envelope ID or document ID to check
- Slack/Teams webhook to post status alerts to
- Minimum status change to notify: `viewed` / `signed` / `completed` / `declined` / `expired` (default: `completed` and `declined`)

## Step 2 — E-Signature Config Discovery

Check for e-signature configuration in this order:

1. `DOCUSIGN_ACCESS_TOKEN` + `DOCUSIGN_ACCOUNT_ID` env vars → DocuSign
2. `HELLOSIGN_API_KEY` env var → HelloSign (Dropbox Sign)
3. `PANDADOC_API_KEY` env var → PandaDoc
4. `~/.claude/esign-config.json`
5. Ask the user

E-signature config format:
```json
{
  "provider": "hellosign",
  "api_key": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "account_id": ""
}
```

## Step 3 — Notification Config Discovery (optional)

Check for notification configuration in this order:

1. `SLACK_WEBHOOK_URL` env var → Slack
2. `TEAMS_WEBHOOK_URL` env var → Teams
3. `~/.claude/notification-config.json`
4. Skip (display in terminal only)

Notification config format:
```json
{
  "provider": "slack",
  "webhook_url": "https://hooks.slack.com/services/xxx/yyy/zzz",
  "default_channel": "#contracts"
}
```

## Step 4 — Load Tracked Envelopes

Read `./esign-log.md` to get the list of tracked envelopes.

For each entry, extract:
- Envelope/document ID
- Provider (docusign / hellosign / pandadoc)
- Document name
- Signers (name + email)
- Sent date
- Previous status (from last check, if available)

If specific envelope ID provided: check only that one.

If `./esign-log.md` does not exist or is empty: "No tracked envelopes found. Send a document first with `/e-sign-send`."

## Step 5 — Poll Provider APIs

For each tracked envelope, check current status:

### DocuSign

```
GET https://na4.docusign.net/restapi/v2.1/accounts/{accountId}/envelopes/{envelopeId}
Authorization: Bearer {access_token}
```

Status field values:
| Status | Meaning |
|---|---|
| `created` | Draft, not sent |
| `sent` | Sent, awaiting signature |
| `delivered` | Opened/viewed by at least one signer |
| `completed` | All signers have signed |
| `declined` | One or more signers declined |
| `voided` | Manually voided |

Also check `recipients` array for per-signer status.

### HelloSign (Dropbox Sign)

```
GET https://api.hellosign.com/v3/signature_request/{signature_request_id}
Authorization: Basic {base64(api_key:)}
```

Key fields:
- `is_complete`: true/false
- `is_declined`: true/false
- `has_error`: true/false
- `signatures[n].status_code`: `awaiting_signature` / `signed` / `declined` / `on_hold`

### PandaDoc

```
GET https://api.pandadoc.com/public/v1/documents/{document_id}
Authorization: API-Key {api_key}
```

Status field values:
| Status | Meaning |
|---|---|
| `document.draft` | Not sent |
| `document.sent` | Sent, awaiting |
| `document.viewed` | Opened by recipient |
| `document.waiting_approval` | Awaiting internal approval |
| `document.completed` | All signed |
| `document.expired` | Past expiration |

## Step 6 — Display Status Board

Show a table of all tracked envelopes:

```
Proposal Tracker — {date}
────────────────────────────────────────
| Document | Sent To | Provider | Status | Last Update | Days Open |
|---|---|---|---|---|---|
| Acme SOW | jane@acme.com | HelloSign | Viewed | 2026-03-23 | 2 |
| Beta NDA | bob@beta.com | DocuSign | Awaiting | 2026-03-20 | 5 |
| Gamma Contract | ceo@gamma.com | PandaDoc | Completed ✅ | 2026-03-22 | 3 |
| Delta Proposal | vp@delta.com | HelloSign | Declined ❌ | 2026-03-21 | 4 |
```

Status icons:
- ✅ Completed (all signed)
- 👁️ Viewed / Delivered
- ⏳ Awaiting signature
- ❌ Declined
- ⚠️ Expired
- 🚫 Voided

Flag stale envelopes: open > 7 days without completion → append "⚠️ Stale — consider sending a follow-up"

For multi-signer documents: show each signer's individual status in a sub-row.

## Step 7 — Detect Status Changes and Post Alerts

Compare current status to previous status (from last check in `./esign-log.md`).

For any status change that meets or exceeds the notification threshold:

Post Slack/Teams alert:

### Slack
```json
{
  "text": "📝 Document Update — {document_name}",
  "blocks": [
    { "type": "header", "text": { "type": "plain_text", "text": "📝 Document Update — {document_name}" }},
    { "type": "section", "fields": [
      { "type": "mrkdwn", "text": "*Status:* {old_status} → {new_status} {icon}" },
      { "type": "mrkdwn", "text": "*Signed by:*\n{signer_name} ({signer_email})" }
    ]},
    { "type": "section", "text": { "type": "mrkdwn", "text": "*Time to sign:* {days_to_sign} days" }}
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
        { "type": "TextBlock", "size": "Large", "weight": "Bolder", "text": "📝 Document Update — {document_name}" },
        { "type": "FactSet", "facts": [
          { "title": "Status", "value": "{old} → {new} {icon}" },
          { "title": "Signed by", "value": "{signer_name}" },
          { "title": "Time to sign", "value": "{days} days" }
        ]}
      ]
    }
  }]
}
```

For declined envelopes: add "Suggested action: Contact {signer_name} to understand their concerns."

## Step 8 — Update Log and Save Report

Update `./esign-log.md` with the latest status for each envelope checked.

Save status report to `./proposal-tracker-{date}.md`:
- Full status board table
- Change summary: "{n} status changes detected"
- Stale envelope list
- Alerts posted (if any)

Confirm to the user:
- Total envelopes checked
- Status change count
- Stale envelopes flagged
- Alerts posted (if any)
- Report saved

## Error Handling

| Error | Action |
|---|---|
| No esign-log.md | "No tracked envelopes found — use /e-sign-send first" |
| Envelope ID not found | "Envelope {id} not found — it may have expired or the ID is incorrect" |
| API 401 | "E-signature credentials expired — re-enter your API key" |
| API 429 | Wait 5 seconds and retry once |
| Provider mismatch | Use the provider from the log entry, not the current config |
| No notification config | Display status board in terminal only |
| Webhook error | Display alerts in terminal; still update log |
