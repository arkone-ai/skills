# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A monorepo of Claude Code skills — npm packages that install `.md` skill files into `~/.claude/skills/`, making them available as `/skill-name` slash commands in any Claude Code session.

## Commands

```bash
# Install all workspace packages locally
npm install

# Publish a skill (run from inside the skill folder)
cd <skill-name> && npm publish --access public

# Test install locally
node install.js
```

## Adding a new skill

| Step | What to do |
|---|---|
| 1 | `mkdir <skill-name>` |
| 2 | Create `skill.md` — the slash command content Claude receives |
| 3 | Create `install.js` — copies `skill.md` to `~/.claude/skills/<skill-name>.md` |
| 4 | Create `package.json` — name `claude-skill-<skill-name>`, `postinstall: "node install.js"` |
| 5 | Create `README.md` |
| 6 | Add entry to root `README.md` table |
| 7 | `npm publish --access public` from inside the skill folder |

## Architecture

- **Root `package.json`** — private npm workspace; `"workspaces": ["*"]` picks up every subfolder
- **Each skill folder** is an independent npm package named `claude-skill-<name>`
- **`install.js`** runs as `postinstall` hook; uses ESM (`"type": "module"`); copies `skill.md` → `~/.claude/skills/<name>.md`
- **`skill.md`** is what Claude Code reads when the user invokes `/skill-name` — write it as instructions to Claude, not to the user
- Skills are published individually; users install with `npm install -g claude-skill-<name>`
