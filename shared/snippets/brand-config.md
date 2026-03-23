## Brand Config Discovery

Before generating, check for existing brand configuration in this order:

1. **User-provided path** — if the user specifies a brand config file, use it
2. **Project-level** — `./brand-config.json` in current working directory
3. **Global config** — `~/.claude/brand-config.json`
4. **Ask the user** — if no config found, ask for the details below

### Brand config format

```json
{
  "company_name": "Acme Corp",
  "logo_path": "/path/to/logo.png",
  "primary_color": "#1a73e8",
  "secondary_color": "#174ea6",
  "accent_color": "#34a853",
  "font": "Inter",
  "footer_text": "Confidential — Acme Corp",
  "website": "https://acme.com"
}
```

### What to ask if no config exists

Ask the user these questions (mark optional ones clearly):

| Question | Required | Default |
|---|---|---|
| Company name | Yes | — |
| Logo file path (PNG/SVG) | No | Generate without logo |
| Primary brand color (hex) | No | `#1a73e8` |
| Secondary brand color (hex) | No | `#174ea6` |
| Accent color (hex) | No | `#34a853` |
| Preferred font | No | `Inter` |
| Footer/confidentiality text | No | `Confidential — {company_name}` |
| Company website | No | — |

After collecting answers, offer to save to `~/.claude/brand-config.json` so future skills pick it up automatically. Always ask permission before writing config files.

### Applying brand assets

| Asset | Where to apply |
|---|---|
| Logo | Header (right-aligned or centered), cover slides |
| Primary color | Headings, horizontal rules, CTA buttons |
| Secondary color | Subheadings, table headers |
| Accent color | Highlights, chart fills, badges |
| Font | All text — fall back to system sans-serif if unavailable |
| Footer text | Bottom of every page / last slide |
