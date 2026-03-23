---
name: clean-my-mac
description: Full Mac diagnostic and cleanup skill. Trigger this skill whenever the user says their Mac is slow, lagging, overheating, fan is loud, memory is full, or asks to clean up background processes, kill runaway processes, clear caches, or free up RAM. Also trigger for phrases like "clean my mac", "mac cleanup", "mac is slow", "too many background processes", or "free up memory". Always use this skill proactively — don't just describe what to do, generate and run the actual bash commands.
---

# clean-my-mac

A fully dynamic Mac diagnostic and cleanup workflow. Never hardcode specific app names or services — always discover what is actually running on the user's machine and ask about those. Follow the four stages in order.

---

## Stage 1 — Diagnose

Generate this script for the user to run in Terminal. Ask them to paste the full output before doing anything else.

```bash
echo "=== TOP CPU PROCESSES ==="
ps -Aceo pid,pcpu,pmem,user,comm | sort -k2 -rn | head -15 | awk '{printf "PID:%-6s CPU:%-6s MEM:%-5s USER:%-14s %s\n",$1,$2,$3,$4,$5}'

echo "=== TOP MEMORY PROCESSES ==="
ps -Aceo pid,pcpu,pmem,user,comm | sort -k3 -rn | head -10 | awk '{printf "PID:%-6s CPU:%-6s MEM:%-5s USER:%-14s %s\n",$1,$2,$3,$4,$5}'

echo "=== MEMORY PRESSURE ==="
vm_stat | grep -E "free|wired|inactive|Pageouts" | head -6
sysctl vm.swapusage

echo "=== ALL BREW SERVICES ==="
brew services list 2>/dev/null || echo "Homebrew not installed"

echo "=== USER LAUNCH AGENTS ==="
ls ~/Library/LaunchAgents/ 2>/dev/null

echo "=== SYSTEM LAUNCH AGENTS ==="
ls /Library/LaunchAgents/ 2>/dev/null

echo "=== SYSTEM LAUNCH DAEMONS ==="
ls /Library/LaunchDaemons/ 2>/dev/null

echo "=== LOGIN ITEMS ==="
osascript -e 'tell application "System Events" to get the name of every login item' 2>/dev/null

echo "=== ESTABLISHED NETWORK CONNECTIONS ==="
lsof -i | grep ESTABLISHED | awk '{print $1,$3,$9}' | sort -u

echo "=== DISK USAGE ==="
df -h / | tail -1

echo "=== SYSTEM INFO ==="
sysctl hw.memsize | awk '{print "Total RAM: " $2/1073741824 " GB"}'
sw_vers -productVersion | xargs echo "macOS:"
```

---

## Stage 2a — Analyse Output

Read everything the user pasted. Build a picture of their specific machine — do not assume anything.

### CPU — flag any process over 15%
For each high-CPU process:
- Look up what it belongs to (which app, which system component)
- Check the `user` column — if it is `root`, it needs `sudo` to kill
- Decide if it is a known macOS system process (safe to ignore) or a third-party/stuck process

### Memory
- Swap over 300MB = memory pressure
- Pages inactive very high = memory is being reclaimed, system is under pressure
- Wired memory = locked by kernel, cannot be freed

### Brew services
- Go through every entry marked `started` in `brew services list`
- For each one, understand what it does (database, web server, queue, AI tool, etc.)
- Flag ones that probably don't need to run 24/7

### Launch agents and daemons
- Go through every `.plist` file found
- Group them by the app they belong to (extract the vendor/app name from the filename)
- Flag updater plists, helper plists, and launcher plists for apps the user may not need always running

### Login items
- List everything that auto-starts at login
- Flag anything that is not a core system tool

### Network connections
- Note any processes making unexpected outbound connections
- Flag anything connecting out that the user might not expect

---

## Stage 2b — Ask The User (REQUIRED — never skip)

Present your findings grouped clearly. Only mention what you actually found — do not invent or assume. Ask the user about each thing before touching anything.

Format like this — adapt entirely to what was discovered:

> Here is what I found on your Mac. Before I change anything I want to check what you actually use:
>
> **[X processes using high CPU]**
> - `[process name]` is using [X]% CPU and belongs to [app/component]. Is this something you actively use?
> - `[process name]` at [X]% — this is [what it does]. Want me to deal with it?
>
> **[Y services running 24/7 via brew]**
> - `[service]` — [what it does]. Do you need this always on, or only sometimes?
> - `[service]` — [what it does]. Same question.
>
> **[Z background agents found in launch agents]**
> - `[app name]` has an auto-updater running. Do you want it to auto-update, or can we disable that?
> - `[app name]` has a background helper. Do you actively use [app]?
>
> **[Login items]**
> - These apps launch at login: [list]. Are all of these ones you want starting automatically?
>
> Once you tell me what you use and what you don't, I'll generate a cleanup script targeted exactly to your setup.

Wait for the user's answers. Do not generate any cleanup script until they respond.

---

## Stage 3 — Generate Cleanup Script

Build the script entirely from what the user said. Every command must be specific to their machine — use the exact plist filenames, process names, and service names from their output. Do not include generic blocks for things that were not found.

### Rules — always follow these
- No `#` comment lines — zsh rejects them when pasting multi-line scripts into Terminal
- Use `echo "..."` lines to label what each block is doing
- Use `sudo` for any process whose `user` column showed `root`
- If the user said "I use this sometimes" for a service — stop it but tell them how to restart it manually
- If the user said "I never use this" — stop it and disable its plist
- If the user said "I use this always" — leave it alone

### Pattern: stopping a brew service
```bash
brew services stop [exact-service-name]
echo "[service] stopped"
```

### Pattern: disabling a user launch agent plist
```bash
launchctl unload ~/Library/LaunchAgents/[exact-filename].plist 2>/dev/null
echo "[app] background agent disabled"
```

### Pattern: disabling a system launch agent (needs sudo)
```bash
sudo launchctl unload /Library/LaunchAgents/[exact-filename].plist 2>/dev/null
echo "[app] system agent disabled"
```

### Pattern: disabling a system daemon (needs sudo)
```bash
sudo launchctl unload /Library/LaunchDaemons/[exact-filename].plist 2>/dev/null
echo "[app] daemon disabled"
```

### Pattern: killing a stuck process running as current user
```bash
pkill -f "[exact-process-name]" && echo "[process] killed" || echo "[process] already gone"
```

### Pattern: killing a stuck process running as root
```bash
sudo pkill -f "[exact-process-name]" && echo "[process] killed" || echo "[process] already gone"
```

### Pattern: if launchctl unload fails (error 5 or permission denied)
Try bootout instead:
```bash
sudo launchctl bootout system /Library/LaunchDaemons/[exact-filename].plist 2>/dev/null
```
If bootout also fails, rename the plist so it can never load again:
```bash
sudo mv /Library/LaunchDaemons/[exact-filename].plist /Library/LaunchDaemons/[exact-filename].plist.disabled 2>/dev/null
echo "[service] permanently blocked"
```

### Pattern: removing a login item
```bash
osascript -e 'tell application "System Events" to delete login item "[exact app name]"' 2>/dev/null
echo "[app] removed from login items"
```

### Cache and memory purge — always safe to include
```bash
sudo rm -rf /Library/Caches/* 2>/dev/null
rm -rf ~/Library/Caches/* 2>/dev/null
rm -rf ~/Library/Logs/* 2>/dev/null
sudo purge
echo "Caches cleared and memory purged"
```

### Always end with verification
```bash
echo ""
echo "=== CPU after cleanup ==="
ps -Aceo pcpu,user,comm | sort -rn | head -10
echo ""
echo "=== Memory after cleanup ==="
vm_stat | grep -E "free|wired|inactive" | head -4
sysctl vm.swapusage
```

---

## Stage 4 — Verify and Iterate

After the user pastes post-cleanup output:
- Confirm each problem process is gone or reduced
- If something respawned: find its plist with `find /Library/LaunchDaemons /Library/LaunchAgents ~/Library/LaunchAgents -name "*[keyword]*"`, then bootout, then rename to `.disabled`
- Explain what any remaining high-CPU items are and whether they are normal
- Show a before/after summary table for all the main culprits
- Give the user this one-liner for the future:

```bash
ps -Aceo pcpu,user,comm | sort -rn | head -10
```

---

## How to manually restart stopped services (tell the user)

For any brew service you stopped, the user can restart it when needed:
```bash
brew services start [service-name]
```
And stop when done:
```bash
brew services stop [service-name]
```

For disabled launch agents, re-enable with:
```bash
launchctl load ~/Library/LaunchAgents/[filename].plist
```

---

## Known safe-to-ignore processes — never flag these as problems

- `kernel_task` — macOS thermal throttle manager, cannot be killed, signals overheating
- `sysmond` — system monitor daemon, always spikes during/after diagnostic commands
- `opendirectoryd` — directory services, spikes briefly after any `sudo` command
- `mds` / `mds_stores` — Spotlight indexing, high after reboots or macOS updates, settles on its own
- `WindowServer` under 15% — normal display compositor activity
- `softwareupdated` — macOS system updater, let it finish and it goes quiet
- `trustd` — Apple certificate validation, normal background activity
- `launchd` — the master process manager, always running
- Any process at 0.0% CPU — not worth touching

---

## Root permission rules

Any process where the `user` column shows `root`, `_driverkit`, `_windowserver`, or any underscore-prefixed user requires `sudo`. Never try a regular `pkill` or `launchctl unload` on these — it will silently fail or return "Operation not permitted". Always prefix with `sudo`.

---

## Key principle

Every Mac is different. The skill's job is to discover what is actually on this person's machine, understand it, ask them about it, and build a script specific to them — not to run a generic checklist. The goal is to leave the user with a faster Mac and a clear understanding of what was changed and why.