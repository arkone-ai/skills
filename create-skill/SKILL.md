---
name: create-skill
description: "Use this skill to scaffold a new Arkone AI skill in the skills monorepo. Triggers: 'create a skill', 'add a new skill', 'scaffold a skill', 'build a skill for X', 'new skill for Y'. Use whenever the user wants to add a new /command to the @arkone_ai skill collection."
license: MIT
compatibility: Designed for Claude Code
---

# Skill: create-skill

Scaffold a new Arkone AI skill in the `/Users/d/projects/skills` monorepo.

## Context

This is the `@arkone_ai` Claude Code skills monorepo. Skills are individual npm packages published under `@arkone_ai/<skill-name>`. Each skill installs a `.md` file into `~/.claude/skills/` and becomes a `/slash-command` in Claude Code.

## Category Structure

Skills live inside category folders. Never create a skill at the repo root (except standalone tools like `autoresearch`).

| Category folder | What skills go here |
|---|---|
| `hr-ops/` | Hiring, screening, onboarding, performance, job descriptions |
| `fin-ops/` | Budgeting, forecasting, unit economics, financial review |
| `bd-ops/` | Deal review, outreach, pipeline hygiene, partnership templates |
| `dev/mobile/` | iOS, Android, React Native, Flutter |
| `dev/frontend/` | React, Vue, web performance, accessibility, CSS |
| `dev/backend/` | API design, database, security, architecture review |
| `dev/devops/` | CI/CD, Docker, Kubernetes, infra review |
| `dev/desktop/` | Electron, macOS, Windows app checks |

## Step-by-Step

### 1. Gather requirements

Ask the user (or infer from context):
- What does the skill do? (one sentence)
- What category does it belong to?
- What slash command name? (e.g. `/screen-candidates`)
- What triggers it? (phrases, file types, user intents)

### 2. Create the folder

```
<category>/<skill-name>/
├── SKILL.md
├── install/
│   └── install.js
├── package.json
└── README.md
```

### 3. Write `SKILL.md`

Use this exact frontmatter structure:

```markdown
---
name: <skill-name>
description: "<one sentence>. Use this skill when: <trigger phrases>. Also trigger for: <more phrases>."
license: MIT
compatibility: Claude Code, Codex, Kiro, and any agent supporting the SKILL.md standard (npx skills)
---

# Skill: <skill-name>

<What this skill does and when to use it.>

## [Section]

<Skill content — write as instructions to Claude, not to the user.>
```

Rules for skill content:
- Write instructions TO Claude (the AI reading this), not to the end user
- Be specific and prescriptive — tell Claude exactly what steps to take
- Include decision trees for ambiguous cases
- Use tables for reference data (checklists, rules, patterns)
- End with a structured output format Claude should produce

### 4. Write `install/install.js`

Skills install to every AI agent already set up on the user's machine. Use this template verbatim — only change the `files` array and the console.log command name.

```js
#!/usr/bin/env node

import { copyFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { homedir } from 'os';

const root = join(import.meta.dirname, '..');
const home = homedir();

// Agents that support SKILL.md-style slash commands
const agents = [
  { name: 'Claude Code', dir: join(home, '.claude', 'skills') },
  { name: 'Codex',       dir: join(home, '.codex',  'skills') },
  { name: 'Kiro',        dir: join(home, '.kiro',   'skills') },
];

const files = [
  { src: join(root, 'SKILL.md'), dest: '<skill-name>.md' },
  // Add more files here if the skill has a knowledge base:
  // { src: join(root, '<kb>.md'), dest: '<kb>.md' },
];

let installed = 0;
for (const agent of agents) {
  if (!existsSync(agent.dir)) continue;
  for (const file of files) {
    copyFileSync(file.src, join(agent.dir, file.dest));
  }
  console.log(`✓ ${agent.name}: ${agent.dir}`);
  installed++;
}

if (installed === 0) {
  mkdirSync(agents[0].dir, { recursive: true });
  for (const file of files) {
    copyFileSync(file.src, join(agents[0].dir, file.dest));
  }
  console.log(`✓ Claude Code: ${agents[0].dir}`);
}

console.log('\nUse /<skill-name> in any supported AI session.');
```

### 5. Write `package.json`

```json
{
  "name": "@arkone_ai/<skill-name>",
  "version": "1.0.0",
  "description": "Claude Code skill: <one sentence description>",
  "type": "module",
  "scripts": {
    "postinstall": "node install/install.js"
  },
  "bin": {
    "<skill-name>": "install/install.js"
  },
  "files": [
    "SKILL.md",
    "install/"
  ],
  "keywords": [
    "claude",
    "claude-code",
    "arkone",
    "<category>",
    "<skill-name>"
  ],
  "license": "MIT",
  "engines": {
    "node": ">=18"
  }
}
```

If the skill has a knowledge base file, add it to `"files"`.

### 6. Write `README.md`

```markdown
# @arkone_ai/<skill-name>

A [Claude Code](https://claude.ai/code) skill that <what it does>.

## Install

\`\`\`bash
npm install -g @arkone_ai/<skill-name>
\`\`\`

Or via Vercel Skills CLI:
\`\`\`bash
npx skills add arkone-ai/skills --skill <skill-name>
\`\`\`

## Usage

In any Claude Code session:

\`\`\`
/<skill-name>
\`\`\`

## What it does

<2-3 sentences or a short bullet list of what Claude does when this skill is invoked.>

## License

MIT
```

### 7. Update root `README.md`

Add a row to the skills table in `/Users/d/projects/skills/README.md` under the correct category section.

### 8. Publish

Tell the user to run:
```bash
cd <category>/<skill-name> && npm publish --access public
```

Once published (or even before, once pushed to GitHub), users can also install via:
```bash
npx skills add arkone-ai/skills --skill <skill-name>
```
No extra setup needed — the `SKILL.md` file makes it automatically compatible with the Vercel Skills ecosystem.

## Output

After scaffolding, show the user:
1. The file tree created
2. The install command
3. The slash command they'll get
4. Any decisions you made that they should review (especially the trigger description in frontmatter)
