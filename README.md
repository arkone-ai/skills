# claude-skills

A collection of [Claude Code](https://claude.ai/code) skills published as individual npm packages.

Each skill installs a `.md` file into `~/.claude/skills/` and can be invoked with `/skill-name` in any Claude Code session.

## Skills

| Package | Skill | Description |
|---|---|---|
| [claude-skill-autoresearch](./autoresearch) | `/autoresearch` | Apply the autoresearch methodology to any LLM app or model training project |

## Install any skill

```bash
npm install -g claude-skill-<name>
```

## Adding a new skill

1. Create a folder: `mkdir <skill-name>`
2. Add `skill.md` — the skill content (invoked by Claude when `/skill-name` is used)
3. Add `install.js` — copies `skill.md` to `~/.claude/skills/<skill-name>.md`
4. Add `package.json` — name it `claude-skill-<skill-name>`, add `postinstall: "node install.js"`
5. Add `README.md`
6. `npm publish --access public` from the skill folder

## Structure

```
skills/
├── package.json          — workspace root (private)
├── autoresearch/
│   ├── skill.md          — skill content
│   ├── install.js        — postinstall installer
│   ├── package.json      — claude-skill-autoresearch
│   └── README.md
└── <next-skill>/
    └── ...
```
