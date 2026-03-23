#!/usr/bin/env node

/**
 * Shared install template for skills.
 * Copy this file to <skill>/install/install.js and replace SKILL_NAME.
 */

import { copyFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { homedir } from 'os';

const SKILL_NAME = '__SKILL_NAME__'; // ← replace this

const root = join(import.meta.dirname, '..');
const home = homedir();

const agents = [
  { name: 'Claude Code', dir: join(home, '.claude', 'skills') },
  { name: 'Codex',       dir: join(home, '.codex',  'skills') },
  { name: 'Kiro',        dir: join(home, '.kiro',   'skills') },
];

const files = [
  { src: join(root, 'SKILL.md'), dest: `${SKILL_NAME}.md` },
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

console.log(`\nUse /${SKILL_NAME} in any supported AI session.`);
