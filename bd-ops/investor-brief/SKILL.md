---
name: investor-brief
description: "Research an investor or VC firm and build a structured brief for fundraising preparation. Use this skill when: 'research this investor', 'investor brief', 'prep for investor meeting', 'VC research', 'tell me about this fund'. Also trigger for: 'investor research', 'fund research', 'VC due diligence', 'fundraising prep', 'investor intel'."
license: MIT
compatibility: Designed for Claude Code
---

# Investor Brief

Research a VC firm or angel investor and produce a structured brief: thesis, portfolio analysis, target partner recommendation, warm intro paths, and tailored talking points.

## When to Use

- Preparing for a first meeting with an investor
- Deciding whether to pitch a specific fund
- Finding warm intro paths into a firm
- Customizing your pitch to match a fund's thesis

## Step 1: Gather Inputs

### Required

| Input | Description |
|---|---|
| Investor / firm name | The VC firm or individual angel to research |

### Optional

| Input | Default if omitted |
|---|---|
| Round type | Not specified |
| Your industry / vertical | Not specified — will still research but thesis mapping will be general |
| Your company one-liner | Not specified |
| Known warm intro paths | Names of people who might connect you |

## Step 2: Research the Firm

Use **WebSearch** and **WebFetch** across all of these areas. Run multiple searches per topic for thorough coverage.

### 2.1 Firm Overview

Search: `"{firm name}" VC fund`, `"{firm name}" crunchbase`, `"{firm name}" about`

Gather:
- Fund name and any sub-funds (Fund I, II, III…)
- AUM and latest fund size
- Stage focus (pre-seed / seed / Series A / growth)
- Check size range (typical first check)
- Geographic focus
- Founded year and website

### 2.2 Investment Thesis

Search: `"{firm name}" investment thesis`, `"{firm name}" what we invest in`, `"{firm name}" blog`, `site:{firm-website} thesis`

Gather:
- Stated investment thesis (their words, not paraphrased)
- Sectors they focus on and explicitly avoid
- Any published criteria (team, market size, revenue thresholds)
- Notable blog posts or essays by partners on what they look for

### 2.3 Portfolio Companies

Search: `"{firm name}" portfolio`, `"{firm name}" investments`, `"{firm name}" crunchbase portfolio`

Gather:
- Total portfolio size (approximate)
- Recent investments (last 2 years) — name, stage, sector
- Notable exits (IPOs, acquisitions)
- Any portfolio companies in your space (for conflict check)
- Distribution by stage and sector

### 2.4 Partner Bios

Search: `"{firm name}" partners team`, `"{partner name}" site:linkedin.com`, `"{partner name}" angel investments`, `"{partner name}" twitter`

For each senior partner:
- Name and title
- Prior firms / operating background
- Sectors they personally lead
- Board seats held
- LinkedIn or Twitter (if public)
- Recent public activity (blog posts, conference talks, tweets)

### 2.5 Recent Activity

Search: `"{firm name}" news {current year}`, `"{firm name}" new fund`, `"{firm name}" exits`

Gather:
- New fund raised (timing matters — early fund = more capital, late fund = may be slowing)
- Recent exits or write-offs
- Any controversy or notable losses
- Partner departures or new additions

## Step 3: Analyze Portfolio for Conflicts and Synergies

- **Conflicts**: List any portfolio companies that compete directly with your company.
- **Synergies**: List portfolio companies that could be customers, partners, or distribution channels.
- **Stage distribution**: Is the fund still investing at your stage or have they moved up-market?

## Step 4: Generate the Brief

### Firm Snapshot

| Field | Detail |
|---|---|
| Fund | {name + fund number} |
| AUM | {amount} |
| Stage Focus | {stages} |
| Check Size | {range} |
| Geography | {regions} |
| Website | {url} |
| Founded | {year} |

### Investment Thesis

2-3 paragraph summary using the firm's own language where possible. Include sectors, stage criteria, and any non-obvious preferences.

### Portfolio Analysis

| Category | Detail |
|---|---|
| Total companies | {count} |
| Recent investments (2yr) | {list with stage + sector} |
| Notable exits | {list} |
| Your-space companies | {list — potential conflicts} |
| Potential synergies | {portfolio companies that could help you} |

### Target Partner Recommendation

Who to pitch and why. Include:
- Name and title
- Why they are the right fit (sector match, background, recent deals in your space)
- How to reach them (direct or via warm intro)
- What they personally care about based on public writing

### Warm Intro Paths

List potential warm intro routes, ordered by strength:
1. Portfolio company founders / executives who may know you or be reachable
2. LP relationships (if known)
3. Mutual connections suggested by the user
4. Conference or community overlap

### Talking Points

5-7 specific points to make in your pitch that align with this fund's thesis. Quote or reference their own language where possible.

> "You've written about X — here's how we address that directly…"

### Red Flags

| Flag | Detail |
|---|---|
| Portfolio conflict | {company name} competes in your space |
| Fund lifecycle | {e.g., Fund IV raised 4 years ago — may be in harvest mode} |
| Sector mismatch | {their focus vs. your sector} |
| Recent losses | {any notable write-offs or controversy} |

## Step 5: Save Output

Save to:

```
./investor-brief-{firm-slug}-{YYYY-MM-DD}.md
```

Where `{firm-slug}` is the firm name lowercased with spaces replaced by hyphens.

## Step 6: Output Summary

```
Investor Brief Complete
────────────────────────
Firm:           {name}
Fund Size:      {amount}
Stage:          {focus}
Target Partner: {name}
Conflicts:      {count} portfolio companies in your space
Warm Paths:     {count} identified
Saved to:       ./investor-brief-{slug}-{date}.md
```

## Error Handling

| Situation | Action |
|---|---|
| Firm not found | Try alternate spellings, ask user for website or Crunchbase URL |
| Very limited public info | Report what was found, note gaps explicitly, suggest checking PitchBook/LinkedIn directly |
| Conflicting fund sizes across sources | Report both, note source |
| Partner bios thin | Note which partners could not be researched; suggest LinkedIn |
| WebSearch unavailable | Note limitation, proceed with any info the user can provide |
| No conflicts found | Explicitly state: no known portfolio conflicts identified |
