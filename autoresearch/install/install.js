#!/usr/bin/env node

import { copyFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { homedir } from 'os';

const skillsDir = join(homedir(), '.claude', 'skills');
const src = join(import.meta.dirname, '..', 'skill.md');
const dest = join(skillsDir, 'autoresearch.md');

if (!existsSync(skillsDir)) {
  mkdirSync(skillsDir, { recursive: true });
}

copyFileSync(src, dest);
console.log(`autoresearch skill installed → ${dest}`);
console.log('Use /autoresearch in any Claude Code session.');
