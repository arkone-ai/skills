#!/usr/bin/env python3
"""Fallback installer for systems without Node.js."""

import shutil
from pathlib import Path

skills_dir = Path.home() / '.claude' / 'skills'
src = Path(__file__).parent.parent / 'skill.md'
dest = skills_dir / 'autoresearch.md'

skills_dir.mkdir(parents=True, exist_ok=True)
shutil.copy2(src, dest)
print(f'autoresearch skill installed → {dest}')
print('Use /autoresearch in any Claude Code session.')
