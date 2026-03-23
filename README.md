# Arkone AI Skills

Slash commands for [Claude Code](https://claude.ai/code), Codex, and Kiro — one install, works everywhere.

Each skill is a focused `.md` file that drops into your AI agent's skills directory and becomes a `/command`. No config, no runtime, no dependencies. Skills tell your AI exactly what to do for a specific task — like having a specialist on call.

## Install any skill

**Via npm** (installs to all agents automatically):
```bash
npm install -g @arkone_ai/<skill-name>
```

**Via Vercel Skills CLI** (installs directly from GitHub):
```bash
npx skills add arkone-ai/skills --skill <skill-name>
```

The npm postinstall hook automatically copies the skill to every AI agent it finds on your machine (`~/.claude/skills/`, `~/.codex/skills/`, `~/.kiro/skills/`).

---

## Skills

### Tools

| Install | Command | What it does |
|---|---|---|
| `npm i -g @arkone_ai/autoresearch` | `/autoresearch` | Apply the autoresearch methodology to any LLM app or model training project |
| `npm i -g @arkone_ai/create-skill` | `/create-skill` | Scaffold a new Arkone AI skill in this monorepo |

### Developer

| Install | Command | What it does |
|---|---|---|
| `npm i -g @arkone_ai/electron-mas-checker` | `/electron-mac-app-store-checker` | Audit an Electron app before Mac App Store submission |

### HR Ops

| Install | Command | What it does |
|---|---|---|
| `npm i -g @arkone_ai/offer-letter` | `/offer-letter` | Generate branded offer letters (PDF/DOCX) and optionally email them to candidates |
| `npm i -g @arkone_ai/cv-screen` | `/cv-screen` | Screen a single CV against a job description with scored fit analysis |
| `npm i -g @arkone_ai/cv-batch-screen` | `/cv-batch-screen` | Batch screen multiple CVs, rank candidates, and produce a comparison report |
| `npm i -g @arkone_ai/hr-policy` | `/hr-policy` | Draft complete HR policy documents (PTO, remote work, expense, harassment, etc.) from topic + key rules |
| `npm i -g @arkone_ai/handbook-section` | `/handbook-section` | Write or rewrite employee handbook sections in plain language |

### Personal

| Install | Command | What it does |
|---|---|---|
| `npm i -g @arkone_ai/clean-my-mac` | `/clean-my-mac` | Diagnose and clean up your Mac — kill runaway processes, stop unnecessary services, clear caches, free RAM |

### Fin Ops

| Install | Command | What it does |
|---|---|---|
| — | — | Coming soon |

### BD Ops

| Install | Command | What it does |
|---|---|---|
| `npm i -g @arkone_ai/prospect-research` | `/prospect-research` | Research a company and build a structured dossier with key people, pain points, and conversation starters |
| `npm i -g @arkone_ai/pitch-deck` | `/pitch-deck` | Generate a branded investor/partner pitch deck (PPTX/PDF) |
| `npm i -g @arkone_ai/proposal` | `/proposal` | Draft a branded commercial proposal with scope, pricing, and terms |
| `npm i -g @arkone_ai/one-pager` | `/one-pager` | Produce a branded single-page product/service overview (PDF) |
| `npm i -g @arkone_ai/cold-email` | `/cold-email` | Generate and optionally send personalized cold outreach emails |
| `npm i -g @arkone_ai/case-study` | `/case-study` | Create a branded case study from client challenge/solution/results |
| `npm i -g @arkone_ai/battlecard` | `/battlecard` | Build an internal competitive battlecard with talk tracks and objection handling |
| `npm i -g @arkone_ai/meeting-brief` | `/meeting-brief` | Research attendees and produce a pre-meeting briefing document |
| `npm i -g @arkone_ai/deal-score` | `/deal-score` | Score a deal on MEDDIC/BANT criteria and identify gaps to address |
| `npm i -g @arkone_ai/sales-deck` | `/sales-deck` | Generate a branded customer-facing sales presentation (PPTX/PDF) |
| `npm i -g @arkone_ai/competitor-analysis` | `/competitor-analysis` | Research competitors with feature comparison matrix and SWOT analysis |
| `npm i -g @arkone_ai/follow-up-sequence` | `/follow-up-sequence` | Generate a multi-touch follow-up email sequence with send support |
| `npm i -g @arkone_ai/sow` | `/sow` | Generate a branded Statement of Work with deliverables and milestones |
| `npm i -g @arkone_ai/lead-enrich` | `/lead-enrich` | Enrich a CSV lead list with company data via web research |
| `npm i -g @arkone_ai/market-sizing` | `/market-sizing` | Estimate TAM/SAM/SOM with top-down and bottom-up analysis |
| `npm i -g @arkone_ai/icp-builder` | `/icp-builder` | Build an Ideal Customer Profile from customer data with scoring rubric |
| `npm i -g @arkone_ai/win-loss-analyze` | `/win-loss-analyze` | Analyze win/loss data to identify patterns and actionable insights |
| `npm i -g @arkone_ai/rfp-analyze` | `/rfp-analyze` | Analyze an RFP with compliance matrix and go/no-go recommendation |
| `npm i -g @arkone_ai/fundraise-tracker` | `/fundraise-tracker` | Track investor pipeline locally with CSV-based fundraise management |
| `npm i -g @arkone_ai/outbound-playbook` | `/outbound-playbook` | Generate a complete outbound BD playbook with sequences, templates, and KPIs |

---

## How it works

```
npm install -g @arkone_ai/<skill-name>
        ↓
postinstall runs install/install.js
        ↓
SKILL.md copied to ~/.claude/skills/, ~/.codex/skills/, ~/.kiro/skills/
        ↓
/<skill-name> available in any session
```

Or via Vercel Skills CLI — no npm publish needed, installs straight from GitHub:
```
npx skills add arkone-ai/skills --skill <skill-name>
```

Skills are plain Markdown. No runtime, no binaries. Compatible with npm install and the `npx skills` ecosystem.

---

## Adding a new skill

Use `/create-skill` in any session — it scaffolds everything following the patterns in this repo.

Or by hand:

| Step | |
|---|---|
| 1 | Create folder under the right category: `hr-ops/screen-candidates/` |
| 2 | Write `SKILL.md` — instructions to the AI, not the user |
| 3 | Write `install/install.js` — multi-agent install (see any existing skill) |
| 4 | Write `package.json` — name: `@arkone_ai/<skill-name>` |
| 5 | Write `README.md` |
| 6 | Add a row to the table above |
| 7 | `npm publish --access public` from the skill folder |

---

## Repo structure

```
skills/
├── autoresearch/                    @arkone_ai/autoresearch
├── create-skill/                    @arkone_ai/create-skill
├── electron-mas-checker/            @arkone_ai/electron-mas-checker
│
├── hr-ops/
│   ├── offer-letter/                @arkone_ai/offer-letter
│   ├── cv-screen/                   @arkone_ai/cv-screen
│   ├── cv-batch-screen/             @arkone_ai/cv-batch-screen
│   ├── hr-policy/                   @arkone_ai/hr-policy
│   └── handbook-section/            @arkone_ai/handbook-section
├── bd-ops/
│   ├── prospect-research/           @arkone_ai/prospect-research
│   ├── pitch-deck/                  @arkone_ai/pitch-deck
│   ├── proposal/                    @arkone_ai/proposal
│   ├── one-pager/                   @arkone_ai/one-pager
│   ├── cold-email/                  @arkone_ai/cold-email
│   ├── case-study/                  @arkone_ai/case-study
│   ├── battlecard/                  @arkone_ai/battlecard
│   ├── meeting-brief/               @arkone_ai/meeting-brief
│   ├── deal-score/                  @arkone_ai/deal-score
│   ├── sales-deck/                  @arkone_ai/sales-deck
│   ├── competitor-analysis/         @arkone_ai/competitor-analysis
│   ├── follow-up-sequence/          @arkone_ai/follow-up-sequence
│   ├── sow/                         @arkone_ai/sow
│   ├── lead-enrich/                 @arkone_ai/lead-enrich
│   ├── market-sizing/               @arkone_ai/market-sizing
│   ├── icp-builder/                 @arkone_ai/icp-builder
│   ├── win-loss-analyze/            @arkone_ai/win-loss-analyze
│   ├── rfp-analyze/                 @arkone_ai/rfp-analyze
│   ├── fundraise-tracker/           @arkone_ai/fundraise-tracker
│   └── outbound-playbook/           @arkone_ai/outbound-playbook
├── shared/
│   ├── snippets/                    Reusable config discovery sections
│   └── install-template.js          Base installer template
├── personal/
│   └── clean-my-mac/              @arkone_ai/clean-my-mac
├── fin-ops/
│   └── <skill>/
└── dev/
    ├── mobile/
    ├── frontend/
    ├── backend/
    ├── devops/
    └── desktop/
```

Each skill is an independent npm package:

```
<skill-name>/
├── SKILL.md          ← what the AI reads when /<skill-name> is invoked
├── install/
│   └── install.js    ← copies SKILL.md to agent skill dirs on npm install
├── package.json      ← @arkone_ai/<skill-name>
└── README.md
```

---

## Compatibility

| Agent | Skills directory | Install method |
|---|---|---|
| [Claude Code](https://claude.ai/code) | `~/.claude/skills/` | npm or `npx skills` |
| [OpenAI Codex](https://openai.com/codex) | `~/.codex/skills/` | npm or `npx skills` |
| [Kiro](https://kiro.dev) | `~/.kiro/skills/` | npm or `npx skills` |
| Any 18+ agents via Vercel Skills | agent-specific dir | `npx skills add arkone-ai/skills --skill <name>` |

---

## License

MIT
