---
name: warm-intro-request
description: "Craft a warm introduction request with a connector email and forwardable blurb. Use this skill when: 'write warm intro', 'ask for an introduction', 'warm intro email', 'request an intro', 'introduction request'. Also trigger for: 'get introduced to', 'ask for intro', 'connector email', 'forwardable intro', 'double opt-in intro'."
license: MIT
compatibility: Designed for Claude Code
---

# Warm Intro Request

Craft two emails: one to the connector requesting the intro, and one forwardable blurb they can send directly. Both optimized for etiquette, brevity, and conversion.

## When to Use

- Asking a mutual connection to introduce you to an investor, prospect, or partner
- Requesting a double opt-in introduction (connector checks with target before forwarding)
- Making it trivially easy for the connector to help you

## Step 1: Gather Inputs

### Required

| Input | Description |
|---|---|
| Target person | Name, company, role |
| Connector | Name of the mutual connection making the intro |
| Context | Why you want the intro — what you'd discuss |

### Optional

| Input | Default |
|---|---|
| Your company / product | Use from brand config or ask |
| Specific ask | `15-minute call` |
| Urgency | None |
| Connector's email | Needed only if sending |

## Step 2: Email Config Discovery

To optionally send the connector email, discover email provider config using this priority chain:

### Priority 1: Environment Variables

| Env Var(s) | Provider |
|---|---|
| `SENDGRID_API_KEY` | SendGrid |
| `RESEND_API_KEY` | Resend |
| `AWS_SES_ACCESS_KEY` + `AWS_SES_SECRET_KEY` + `AWS_SES_REGION` | AWS SES |

### Priority 2: Config File

Check `~/.claude/email-config.json`:

```json
{
  "provider": "sendgrid",
  "api_key": "SG.xxxx",
  "from_email": "you@company.com",
  "from_name": "Your Name",
  "reply_to": "you@company.com"
}
```

### Priority 3: Ask the User

| Field | Required |
|---|---|
| Provider (sendgrid / resend / ses) | Yes |
| API key | Yes |
| From email | Yes |
| From name | No |
| Reply-to | No |

If user declines email setup, save draft only.

## Step 3: Research Context (if needed)

If the user hasn't provided enough detail about why the target would care, use WebSearch to find:
- Target's role and company focus
- Any recent news about their company
- Shared interests or context that makes the intro more relevant

Use this to sharpen the forwardable blurb's "why you would care" sentence.

## Step 4: Craft the Connector Email

**Rules:**
- Under 100 words total
- Respectful of the connector's time — make it easy to say no
- One clear ask: "Would you be open to introducing me to {target}?"
- No guilt, no pressure
- Include opt-out: "No worries at all if this isn't a fit"
- The forwardable blurb goes below a separator line so they can forward the whole email

**Structure:**

```
Hi {connector},

{1-2 sentence personal context — how you know them or why you're reaching out}

I'd love an intro to {target name} at {target company}. {1 sentence on why — what you'd discuss or why this is relevant}.

Would you be open to making an intro? I've included a forwardable blurb below if that helps. No worries at all if this isn't a good fit.

{your name}

---

[Forwardable blurb below — you can forward this directly]

{Insert forwardable blurb here}
```

## Step 5: Craft the Forwardable Blurb

**Rules:**
- Under 80 words total
- 3-4 sentences max
- Written so the connector can forward it without editing a word
- Tone: confident but not salesy

**Structure:**
1. Who you are (name, company, role — 1 sentence)
2. What you do (one specific sentence — not a generic pitch)
3. Why the target would care (specific relevance to their world)
4. The ask (specific: "15-min call", "quick email exchange", "feedback on X")

**Example:**
> "I'm Jane, founder of Acme — we help Series A companies reduce infrastructure costs by 40% using eBPF. I saw that {target company} just expanded their platform team, which is exactly when infra costs tend to spike. Would love a 15-min chat to share what's worked for similar teams. Happy to make it worth {target}'s time."

## Step 6: Send or Save

If email config exists AND connector's email is provided:
1. Display both the connector email and forwardable blurb
2. Ask: "Send the connector email to {connector} at {email}? yes/no"
3. Only send after "yes"
4. Report result

Always save to `./warm-intro-request-{target-slug}-{YYYY-MM-DD}.md` regardless of send status. File should contain:
- Section: Connector Email (with forwardable blurb below the fold)
- Section: Standalone Forwardable Blurb
- Section: Notes (connector, target, context, status)

## Step 7: Output Summary

| Field | Value |
|---|---|
| Target | {name} at {company} |
| Connector | {name} |
| Connector email | {word count} words |
| Forwardable blurb | {word count} words |
| Status | Sent / Draft |
| File | ./warm-intro-request-{slug}-{date}.md |

## Error Handling

| Error | Action |
|---|---|
| Missing target name/company | Ask before proceeding |
| Missing connector name | Ask — cannot craft email without this |
| WebSearch unavailable | Proceed with user-provided context |
| Email config not found | Save draft, skip sending |
| Send fails | Show error, confirm draft was saved |
| Connector email not provided | Save draft only, note that sending requires connector's email |
