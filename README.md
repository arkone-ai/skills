# Arkone AI Skills

Slash commands for [Claude Code](https://claude.ai/code), Codex, and Kiro — one install, works everywhere.

Each skill is a focused `.md` file that drops into your AI agent's skills directory and becomes a `/command`. No config, no runtime, no dependencies. Skills tell your AI exactly what to do for a specific task — like having a specialist on call.

## Install any skill

```bash
npm install -g @arkone_ai/<skill-name>
```

The postinstall hook automatically copies the skill to every AI agent it finds on your machine (`~/.claude/skills/`, `~/.codex/skills/`, `~/.kiro/skills/`).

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
| — | — | Coming soon |

### Fin Ops

| Install | Command | What it does |
|---|---|---|
| — | — | Coming soon |

### BD Ops

| Install | Command | What it does |
|---|---|---|
| — | — | Coming soon |

---

## How it works

```
npm install -g @arkone_ai/<skill-name>
        ↓
postinstall runs install/install.js
        ↓
skill.md copied to ~/.claude/skills/, ~/.codex/skills/, ~/.kiro/skills/
        ↓
/<skill-name> available in any session
```

Skills are plain Markdown. No runtime, no binaries. They work on any AI agent that supports the `SKILL.md` standard.

---

## Adding a new skill

Use `/create-skill` in any session — it scaffolds everything following the patterns in this repo.

Or by hand:

| Step | |
|---|---|
| 1 | Create folder under the right category: `hr-ops/screen-candidates/` |
| 2 | Write `skill.md` — instructions to the AI, not the user |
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
│   └── <skill>/                     @arkone_ai/<skill>
├── fin-ops/
│   └── <skill>/
├── bd-ops/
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
├── skill.md          ← what the AI reads when /<skill-name> is invoked
├── install/
│   └── install.js    ← copies skill.md to agent skill dirs on npm install
├── package.json      ← @arkone_ai/<skill-name>
└── README.md
```

---

## Compatibility

| Agent | Skills directory | Status |
|---|---|---|
| [Claude Code](https://claude.ai/code) | `~/.claude/skills/` | Supported |
| [OpenAI Codex](https://openai.com/codex) | `~/.codex/skills/` | Supported |
| [Kiro](https://kiro.dev) | `~/.kiro/skills/` | Supported |

---

## License

MIT
