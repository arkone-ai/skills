## Calendar Config Discovery

Before any calendar operation, check for existing calendar configuration in this order:

1. **Environment variables** (check in order):
   - `CALCOM_API_KEY` → provider is cal.com
   - `GOOGLE_CALENDAR_CREDENTIALS` → provider is Google Calendar (path to credentials JSON)
   - `OUTLOOK_CLIENT_ID` + `OUTLOOK_CLIENT_SECRET` → provider is Outlook/Microsoft
2. **Global config** — `~/.claude/calendar-config.json`
3. **Ask the user** — if no config found, ask for the details below

### Calendar config format

```json
{
  "provider": "calcom",
  "api_key": "cal_xxxx",
  "default_duration": 30,
  "default_timezone": "America/New_York",
  "booking_link": "https://cal.com/user"
}
```

Supported providers: `calcom`, `google`, `outlook`

### What to ask if no config exists

| Question | Required | Default |
|---|---|---|
| Calendar provider (calcom / google / outlook) | Yes | — |
| API key / credentials path | Yes | — |
| Default meeting duration (minutes) | No | 30 |
| Default timezone | No | System timezone |
| Booking link (if using cal.com/Calendly) | No | — |

After collecting answers, offer to save to `~/.claude/calendar-config.json` for future use.

### If no calendar config and user declines setup

Skip scheduling. Output suggested meeting times and a draft invite as text, and tell the user:
> "To enable calendar integration, set `CALCOM_API_KEY` env var or run this skill again and provide calendar config when prompted."
