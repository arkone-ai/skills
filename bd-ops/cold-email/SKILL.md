---
name: cold-email
description: "Generate and optionally send personalized cold outreach emails to prospects. Use this skill when: 'write cold email', 'draft outreach email', 'cold outreach', 'prospect email', 'send cold email to'. Also trigger for: 'sales email', 'outbound email', 'intro email to prospect', 'business development email'."
license: MIT
compatibility: Designed for Claude Code
---

# Cold Email Skill

Generate and optionally send personalized cold outreach emails to prospects with multi-provider email support.

## When to Use

Invoke when the user wants to write, draft, or send a cold email, outreach email, intro email, follow-up sequence, or sales email to a prospect.

## Step 1: Gather Inputs

### Required Inputs

| Input | Description |
|---|---|
| Prospect name | Full name of the person being emailed |
| Prospect company | Company the prospect works at |
| Prospect email | Required only if sending; not needed for draft-only |
| Your company/product | One-liner describing what you do |

### Optional Inputs

| Input | Default if omitted |
|---|---|
| Prospect's role/title | Omit from email if unknown |
| Specific pain point to address | Infer from research in Step 2 |
| Your value prop for them | Derive from company one-liner |
| Tone | `professional` (options: professional, casual, bold) |
| CTA type | `book a call` (options: book a call, reply, visit link) |
| Reference | None (mutual connection, event, content they published) |
| Follow-up sequence | No (if yes, ask how many touches, max 4) |

If the user provides all required inputs upfront, do not re-ask. Proceed directly.

## Step 2: Research the Prospect

If the user has not provided enough context to write a personalized opening line, perform research.

Use **WebSearch** to find:
1. What the prospect's company does (product, market, recent funding, size)
2. Recent company news (launches, partnerships, hiring, press)
3. Prospect's LinkedIn activity, recent posts, talks, or published content

Use findings to craft a specific, relevant opening line. Never use generic openers like "I hope this email finds you well" or "I came across your company."

If WebSearch is unavailable or yields nothing useful, ask the user for one specific detail about the prospect that can anchor the opening line.

## Step 3: Brand Config Discovery

Load the sender's brand information using this priority chain:

1. Check if the user provided company info directly in the conversation
2. Check `./brand-config.json` in the current working directory
3. Check `~/.claude/brand-config.json`
4. Ask the user

**Minimum required fields:**

| Field | Required | Example |
|---|---|---|
| `company_name` | Yes | "Acme Corp" |
| `website` | Yes | "https://acme.com" |
| `one_liner` | No | "We help B2B teams close deals faster" |
| `sender_name` | No | "Jane Smith" |
| `sender_title` | No | "Head of Partnerships" |

Config format: JSON with keys `company_name`, `website`, `one_liner`, `sender_name`, `sender_title`. After collecting brand info, offer to save it to `~/.claude/brand-config.json` so future runs skip this step. Respect the user's choice if they decline.

## Step 4: Craft the Email

### Subject Line Rules

- Keep under 6 words
- Be specific to the prospect or their company
- No spam triggers: no ALL CAPS, no "free", no exclamation marks, no "RE:" tricks
- No emojis in subject lines
- Good examples: "Quick question about {company}", "{Mutual connection} suggested I reach out", "Idea for {specific initiative}"

### Email Structure

Write the email body following this exact structure:

**1. Personalized Opening (1-2 sentences)**
Reference something specific: their company's recent news, a post they wrote, a mutual connection, their role, or a concrete observation about their business. This must feel hand-written, not templated.

**2. Bridge (1-2 sentences)**
Connect their world to your value proposition. Frame it around their likely challenge or goal, not your product features. Use phrases like "we've been helping teams like yours..." or "a lot of {role}s we talk to are dealing with..."

**3. Value Statement (1 sentence)**
State what you do plus one proof point. The proof point can be a metric, a named customer (if permitted), or a specific outcome. Keep it concrete: "We helped {similar company} cut {metric} by {amount}" is stronger than "We provide best-in-class solutions."

**4. CTA (1 sentence)**
A single, clear, low-commitment ask. Match the CTA type the user requested:
- **Book a call:** "Worth a 15-min chat this week?"
- **Reply:** "Would it make sense for me to share how we did this for {similar company}?"
- **Visit link:** "I put together a quick breakdown here: {link} — curious what you think."

Never stack multiple CTAs. One ask only.

**5. Sign-off**
```
{Sender name}
{Title}, {Company}
```

### Email Rules

| Rule | Rationale |
|---|---|
| Keep under 120 words total | Shorter emails get higher response rates |
| No attachments | Attachments kill deliverability on cold emails |
| No jargon or buzzwords | "Synergy", "leverage", "disrupt" = instant delete |
| Sound human, not templated | Read it aloud; if it sounds like a robot, rewrite |
| One CTA only | Multiple asks = no action taken |
| No HTML formatting | Plain text performs better for cold outreach |
| Include opt-out line | CAN-SPAM compliance (see Step 8) |

### Opt-Out Line

Always append this line at the bottom of the email, below the signature:

```
PS — If you'd prefer not to hear from me, just reply "unsubscribe" and I'll remove you immediately.
```

## Step 5: Generate Follow-Up Sequence

Only generate follow-ups if the user requested them. Default to 3 follow-ups (4 total touches including the original).

### Follow-Up Schedule

| Touch | Timing | Strategy | Max Words |
|---|---|---|---|
| Touch 1 | Day 0 | Original email (Step 4) | 120 |
| Touch 2 | Day 3 | New value angle; brief reference to original email | 90 |
| Touch 3 | Day 5 | Share a relevant resource (case study, article, insight) | 70 |
| Touch 4 | Day 7 | Breakup email — friendly close, leave door open | 50 |

### Follow-Up Rules

- Each follow-up must be shorter than the previous one
- Touch 2: Open with "I sent a note a few days ago about..." then pivot to a new angle or value point the original email did not cover
- Touch 3: Lead with value — share something useful regardless of whether they buy. "Thought you might find this relevant:" + link or insight
- Touch 4: Breakup — "Seems like this isn't the right time, totally understand. If {pain point} comes back on your radar, happy to chat. No hard feelings either way."
- Never guilt-trip, never use "just following up" or "bumping this to the top of your inbox"
- Every follow-up must include the opt-out line

## Step 6: Email Config Discovery

To send emails, discover the email provider configuration using this priority chain:

### Priority 1: Environment Variables

Check for these environment variables and auto-detect the provider:

| Env Var(s) | Provider |
|---|---|
| `SENDGRID_API_KEY` | SendGrid |
| `RESEND_API_KEY` | Resend |
| `AWS_SES_ACCESS_KEY` + `AWS_SES_SECRET_KEY` + `AWS_SES_REGION` | AWS SES |

### Priority 2: Config File

Check `~/.claude/email-config.json` — JSON with keys: `provider`, `api_key`, `from_email`, `from_name`, `reply_to`.

### Priority 3: Ask the User

If no config is found, ask:

| Field | Required | Notes |
|---|---|---|
| `provider` | Yes | sendgrid, resend, or ses |
| `api_key` | Yes | API key or access credentials |
| `from_email` | Yes | Verified sender address |
| `from_name` | No | Display name |
| `reply_to` | No | Defaults to from_email |

After collecting, offer to save to `~/.claude/email-config.json`. If the user declines email setup entirely, skip sending and save the draft to a file instead.

### Sending Patterns

| Provider | Method | Endpoint / Command |
|---|---|---|
| SendGrid | `curl -X POST` with Bearer auth | `https://api.sendgrid.com/v3/mail/send` — JSON body with `personalizations`, `from`, `reply_to`, `subject`, `content` (type: text/plain) |
| Resend | `curl -X POST` with Bearer auth | `https://api.resend.com/emails` — JSON body with `from`, `to`, `reply_to`, `subject`, `text` |
| SES | `aws ses send-email` CLI | `--from`, `--destination ToAddresses=`, `--message Subject={Data=},Body={Text={Data=}}`, `--reply-to-addresses`, `--region` |

For all providers: use plain text only (no HTML), substitute actual values for prospect email, subject, and body. Set Content-Type to application/json for curl requests.

## Step 7: Send or Save

If email config exists AND prospect email is provided: show final email, ask for explicit confirmation ("Send this email to {prospect} at {email}? yes/no"), only send after "yes", report result. **Never send without user confirmation.**

Always save email to `./cold-email-{prospect-first-name}-{YYYY-MM-DD}.md` regardless of send status. Include all follow-up touches in the same file with headers and scheduled dates.

## Step 8: Output Summary

Present a summary table with: Prospect (name at company), Subject, Word count, Status (Sent/Draft), File path, Follow-ups (count or None). If follow-ups exist, add a schedule table showing each touch with date and status.

## Error Handling

| Error | Action |
|---|---|
| Missing prospect name or company | Ask user before proceeding |
| WebSearch unavailable | Ask user for one personalization detail |
| Brand config not found | Ask user for company_name and website |
| Email config not found | Save draft, skip sending |
| API key invalid / send fails | Show error, save draft as fallback, suggest user verify credentials |
| Prospect email missing | Save draft, note that email was not provided for sending |
| Rate limit hit | Wait and retry once; if still failing, save draft |

## CAN-SPAM Compliance

| Requirement | Detail |
|---|---|
| No deceptive subject lines | Subject must relate to email content |
| Identify as ad if applicable | Promotional emails must be identifiable as such |
| Physical address for bulk | Remind user to add business address for bulk campaigns |
| Honor opt-outs | Opt-out line is mandatory; remove prospects who reply "unsubscribe" |
| Process opt-outs in 10 days | Remind user of this obligation |

For one-to-one outreach (not bulk), CAN-SPAM requirements are lighter, but including an opt-out mechanism is still best practice.
