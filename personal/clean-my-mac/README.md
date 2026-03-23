# @arkone_ai/clean-my-mac

A [Claude Code](https://claude.ai/code) skill that diagnoses and cleans up your Mac — kills runaway processes, stops unnecessary services, clears caches, and frees RAM.

## Install

```bash
npm install -g @arkone_ai/clean-my-mac
```

Or via Vercel Skills CLI:
```bash
npx skills add arkone-ai/skills --skill clean-my-mac
```

## Usage

In any Claude Code session:

```
/clean-my-mac
```

## What it does

- Runs a full diagnostic: CPU hogs, memory pressure, brew services, launch agents/daemons, login items, and network connections
- Analyses everything it finds and explains what each process/service does
- Asks you what you use before touching anything — nothing is killed or disabled without your approval
- Generates a cleanup script tailored to your specific machine
- Verifies results and handles respawning processes
- Gives you a before/after summary and a one-liner for future monitoring

## License

MIT
