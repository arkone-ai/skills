---
name: e-sign-send
description: Send a document for e-signature via DocuSign, HelloSign, or PandaDoc. Triggers on phrases like "send for signature", "e-sign this document", "send contract for signing", "DocuSign this", "send NDA for signature", "get signatures on proposal", "send for e-signature".
license: MIT
compatibility: Designed for Claude Code
---

# /e-sign-send

Upload a document and send it for e-signature via DocuSign, HelloSign (Dropbox Sign), or PandaDoc — with configurable signing order, expiration, and CC recipients.

## Step 1 — Gather Inputs

Ask the user for the following.

**Required:**
- File path to the document to send (PDF recommended; DOCX accepted by some providers)
- Signer details: name + email for each signer (can be multiple)

**Optional (ask, don't block on):**
- Document title (default: file name without extension)
- Message to signers (shown in the email they receive)
- Signing order: `sequential` (one at a time, in order) / `parallel` (all at once) — default: parallel
- Expiration days (default: 30)
- CC recipients (email addresses to receive a copy when complete)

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

Supported providers: `docusign`, `hellosign`, `pandadoc`

If no config found, ask:
| Question | Required | Default |
|---|---|---|
| Provider (docusign / hellosign / pandadoc) | Yes | — |
| API key or access token | Yes | — |
| Account ID (DocuSign only) | DocuSign: Yes | — |

After collecting, offer to save to `~/.claude/esign-config.json`. Never display API keys after saving.

## Step 3 — Validate and Preview

Validate before sending:
1. Check the file exists at the provided path — if not: "File not found at {path}"
2. Verify file format: PDF is required for DocuSign and HelloSign; PandaDoc accepts PDF and DOCX
3. Confirm signer details are complete (name + email for each)

Show the user a confirmation summary before sending:
```
Ready to send for signature:

Document: {filename}
Title: {document_title}
Provider: {provider}
Signers:
  1. {Name} <{email}> {(signer 1 of 2 — signs first) if sequential}
  2. {Name} <{email}>
Signing order: {sequential / parallel}
Expiration: {n} days
CC: {cc_list or "none"}
Message: "{message}"

Send now? (yes/no)
```

Wait for confirmation before proceeding.

## Step 4 — Send via Provider

### DocuSign

Create envelope:
```
POST https://na4.docusign.net/restapi/v2.1/accounts/{accountId}/envelopes
Authorization: Bearer {access_token}
Content-Type: application/json
{
  "emailSubject": "{document_title}",
  "emailBlurb": "{message}",
  "status": "sent",
  "documents": [{
    "documentBase64": "{base64_encoded_pdf}",
    "name": "{document_title}",
    "fileExtension": "pdf",
    "documentId": "1"
  }],
  "recipients": {
    "signers": [
      {
        "email": "{signer_email}",
        "name": "{signer_name}",
        "recipientId": "1",
        "routingOrder": "1",
        "tabs": { "signHereTabs": [{ "anchorString": "/sig1/", "anchorYOffset": "0" }] }
      }
    ],
    "carbonCopies": [{ "email": "{cc_email}", "name": "{cc_name}", "recipientId": "99" }]
  },
  "expirationDays": "{expiration_days}"
}
```

Note: DocuSign uses `anchorString` tabs or coordinate-based tabs. Use anchor `/sig{n}/` for each signer by default.

### HelloSign (Dropbox Sign)

```
POST https://api.hellosign.com/v3/signature_request/send
Authorization: Basic {base64(api_key:)}
Content-Type: multipart/form-data

file[0]: {pdf_file}
title: {document_title}
message: {message}
signers[0][name]: {signer_name}
signers[0][email_address]: {signer_email}
signers[1][name]: {signer2_name}
signers[1][email_address]: {signer2_email}
signing_redirect_url: (optional)
expires_at: {unix_timestamp}
cc_email_addresses[0]: {cc_email}
```

For sequential signing: add `signing_options[order]` parameter with ordered signer array.

### PandaDoc

Step 1 — Create document:
```
POST https://api.pandadoc.com/public/v1/documents
Authorization: API-Key {api_key}
Content-Type: multipart/form-data

file: {pdf_file}
data: {"name": "{document_title}", "recipients": [{"email": "{email}", "first_name": "{name}", "role": "signer"}]}
```

Step 2 — Send document:
```
POST https://api.pandadoc.com/public/v1/documents/{document_id}/send
Authorization: API-Key {api_key}
{ "message": "{message}", "silent": false }
```

## Step 5 — Log and Confirm

After successful send, append to `./esign-log.md`:
```markdown
## {timestamp}
- Document: {filename}
- Title: {document_title}
- Provider: {provider}
- Envelope/Document ID: {envelope_id}
- Signers: {signer_list}
- Sent: {date}
- Expires: {expiration_date}
- Status: sent
```

Confirm to the user:
- Envelope/document ID
- Status tracking instructions (e.g., "Check status with `/proposal-tracker` using ID: {id}")
- Expiration date
- CC recipients notified

## Error Handling

| Error | Action |
|---|---|
| File not found | "File not found at {path} — check the path and try again" |
| Unsupported file format | "PDF is required for {provider} — convert your file and try again" |
| No e-signature config | Ask for provider and credentials; offer to save |
| Auth failure (401) | "Authentication failed — check your API key or refresh your access token" |
| Invalid signer email | "Invalid email format for {name}: {email} — correct and retry" |
| Provider API error | Show error message and suggest checking provider status page |
| User declines confirmation | "Sending cancelled — run /e-sign-send again when ready" |
| Document too large | Note size limit per provider (DocuSign: 25MB, HelloSign: 20MB, PandaDoc: 200MB) |
