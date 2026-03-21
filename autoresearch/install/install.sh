#!/bin/sh
# Fallback installer for systems without Node.js or Python.
SKILLS_DIR="$HOME/.claude/skills"
SRC="$(dirname "$0")/../skill.md"
DEST="$SKILLS_DIR/autoresearch.md"

mkdir -p "$SKILLS_DIR"
cp "$SRC" "$DEST"
echo "autoresearch skill installed → $DEST"
echo "Use /autoresearch in any Claude Code session."
