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
  { src: join(root, 'SKILL.md'), dest: 'prospect-research.md' },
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

console.log('\nUse /prospect-research in any supported AI session.');
