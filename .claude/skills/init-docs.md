# Skill: init-docs

Bootstrap the AI-optimized documentation system for the current project.

## What This Skill Does

Analyzes the current project and generates:
1. An updated `CLAUDE.md` (≤150 lines) with commands, task recipes, and a read-if trigger table
2. A `docs/` folder with structured sub-files
3. A `docs/state.md` for session continuity
4. Frontmatter on every doc file for AI scanning

## Methodology (Apply to Every Project)

### Step 1 — Analyze the Project

Before writing anything, explore:
- Framework and language (Next.js, Python, Rails, React Native, etc.)
- Entry points and route structure
- Key components or modules
- API routes or endpoints
- External services (payments, auth, CMS, analytics)
- Existing CLAUDE.md or docs
- Any `.env.example` or env vars in use

### Step 2 — Design the docs/ Structure

Use this decision tree:

**Always create:**
- `docs/state.md` — current work + decision log
- `docs/env-vars.md` — if the project has env vars

**Create as folders (with README.md index) when there are 4+ items:**
- `docs/components/` — if frontend with multiple component groups
- `docs/api/` — if 3+ API routes
- `docs/models/` — if 3+ data models (backend projects)

**Create as single files:**
- `docs/blog-system.md` — if there's a content/blog system
- `docs/auth.md` — if there's a complex auth flow
- `docs/database.md` — if there's a DB schema
- `docs/deployment.md` — if deployment is non-trivial

**Sub-file groupings for components (adapt to project):**
- `layout.md` — navigation, headers, footers, page shells
- `hero-animation.md` — complex animations, special interactions
- `forms.md` — forms, validation, submission flows
- `pricing.md` — pricing, payments, checkout
- `content.md` — marketing/content sections

### Step 3 — Write Each File with These Standards

**Frontmatter on every doc file:**
```markdown
---
covers: ComponentA, ComponentB, ConceptC
read-when: working on X, Y, Z
skip-when: working on A, B, C
last-updated: YYYY-MM-DD
---
```

**Content standards:**
- Tables over prose for reference material
- `## Gotchas` section at the bottom of every component/API file
- One-sentence descriptions, not paragraphs
- Include file paths for every component/function mentioned
- Include props tables for components
- Include request/response shapes for API routes

### Step 4 — Write CLAUDE.md (≤150 lines)

Structure:
1. **Session Protocol** — read `docs/state.md`, update at end
2. **Commands** — how to run/build/test/deploy
3. **Architecture** — 5-10 lines max, text diagram if helpful
4. **Read-If Trigger Table** — maps tasks to specific doc files
5. **Common Task Recipes** — step-by-step for top 5-8 recurring tasks
6. **Key Conventions** — naming, patterns, important rules (one-liners)
7. **Env Vars Summary** — names only, link to `docs/env-vars.md` for detail

**Read-If Table format:**
```markdown
| Task involves... | Read this |
|---|---|
| Navigation, header, footer | `docs/components/layout.md` |
| Any API route | `docs/api/README.md` first |
```

**Task Recipe format:**
```markdown
**Add a new page:**
1. Create `src/app/(light-mode)/[route]/page.js`
2. Gets Navbar + Footer automatically from group layout
```

### Step 5 — Write docs/state.md

```markdown
# Project State

## Current Work
**Branch:** [current branch]
**In Progress:** [what's being worked on right now]
**Status:** [brief status]
**Next:** [immediate next steps]
**Don't touch:** [fragile areas, calibrated values, WIP that shouldn't be changed]

---

## Decision Log

### [Today's Date]
- **[Decision made].** [One sentence rationale.]
```

### Step 6 — Report

After creating all files, output:
1. List of all files created with one-line descriptions
2. Suggested `// @docs path/to/doc.md` inline comments to add manually to complex source files
3. Any gaps found (missing env vars, undocumented patterns, etc.)

---

## Inline @docs Comment Convention

Suggest this comment at the top of complex files (after any existing imports/header):

```js
// @docs docs/components/hero-animation.md
```

```python
# @docs docs/api/payments.md
```

This creates bidirectional navigation: code → docs. The comment is just a path reference — it doesn't do anything automatically, but AI and developers can follow it instantly.

---

## Quality Checklist

Before finishing, verify:
- [ ] CLAUDE.md is ≤150 lines
- [ ] No content is duplicated between CLAUDE.md and docs/
- [ ] Every docs/ file has frontmatter with `read-when` and `skip-when`
- [ ] Every component doc has a `## Gotchas` section
- [ ] Every API doc has request/response shapes
- [ ] `docs/state.md` has both `## Current Work` and `## Decision Log` sections
- [ ] Read-if table covers all major docs/ files
- [ ] Task recipes cover the most common development tasks for this project type

---

## Maintenance Instructions (embed in CLAUDE.md of every project)

```markdown
## Session Protocol
1. Read `docs/state.md` at session start
2. Use the Read-If table before reading any doc file
3. At session end: overwrite `## Current Work` in `docs/state.md`; append new decisions to `## Decision Log` (max 15 entries)
```
