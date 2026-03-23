## Email Config Discovery

Before sending any email, check for existing email configuration in this order:

1. **Environment variables** (check in order):
   - `SENDGRID_API_KEY` → provider is SendGrid
   - `RESEND_API_KEY` → provider is Resend
   - `AWS_SES_ACCESS_KEY` + `AWS_SES_SECRET_KEY` + `AWS_SES_REGION` → provider is SES
2. **Global config** — `~/.claude/email-config.json`
3. **Ask the user** — if no config found, ask for the details below

### Email config format

```json
{
  "provider": "sendgrid",
  "api_key": "SG.xxxx",
  "from_email": "team@company.com",
  "from_name": "Company Name",
  "reply_to": "founder@company.com"
}
```

Supported providers: `sendgrid`, `resend`, `ses`

### What to ask if no config exists

| Question | Required | Default |
|---|---|---|
| Email provider (sendgrid / resend / ses) | Yes | — |
| API key | Yes | — |
| From email address | Yes | — |
| From display name | No | Company name from brand config |
| Reply-to address | No | Same as from email |

After collecting answers, offer to save to `~/.claude/email-config.json` for future use. **Never log or display API keys after saving.**

### Sending via each provider

**SendGrid:**
```bash
curl -X POST https://api.sendgrid.com/v3/mail/send \
  -H "Authorization: Bearer $SENDGRID_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"personalizations":[{"to":[{"email":"TO"}]}],"from":{"email":"FROM","name":"NAME"},"subject":"SUBJ","content":[{"type":"text/html","value":"BODY"}]}'
```

**Resend:**
```bash
curl -X POST https://api.resend.com/emails \
  -H "Authorization: Bearer $RESEND_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"from":"NAME <FROM>","to":["TO"],"subject":"SUBJ","html":"BODY"}'
```

**SES (via AWS CLI):**
```bash
aws ses send-email --from "FROM" --destination "ToAddresses=TO" --message "Subject={Data=SUBJ},Body={Html={Data=BODY}}" --region $AWS_SES_REGION
```

### If no email config and user declines setup

Skip sending. Output the generated content locally and tell the user:
> "To enable email delivery, set `SENDGRID_API_KEY` env var or run this skill again and provide email config when prompted."
