---
name: electron-mac-app-store-checker
description: "Use this skill whenever the user wants to check, validate, or audit an Electron macOS app before submitting it to the Mac App Store (MAS). Triggers include: 'check my electron app', 'ready for app store', 'pre-submission check', 'will apple reject', 'MAS submission', 'mac app store review', 'entitlements', 'sandbox issues', 'code signing electron', 'app review guidelines mac'. Also use when the user shows you build config (package.json, electron-builder config, .plist files, Info.plist, entitlements files) and asks if it looks correct for MAS submission."
license: Proprietary
---

# Electron Mac App Store Pre-Submission Checker

## Overview

This skill checks an Electron macOS app against Apple's App Review Guidelines and Electron's MAS requirements before submission. It can audit file contents, configs, entitlements, Info.plist, and build settings, then produce a structured pass/fail/warning report with actionable fixes.

## Knowledge Base Location

The full knowledge base is at: `~/.claude/skills/electron-mas-knowledge-base.md`

**Always read the knowledge base before running any checks.** It contains the authoritative rules, entitlement reference tables, rejection cause patterns, and test commands.

```bash
# Load the knowledge base before starting checks
cat ~/.claude/skills/electron-mas-knowledge-base.md
```

---

## How to Run a Check

### Step 1 — Identify what the user has provided

Look for any of:
- `package.json` with electron-builder config (`build` key)
- `*.plist` files (entitlements, Info.plist)
- `.app` bundle (directory or upload)
- Source code files (check for sandbox-incompatible patterns)
- App Store Connect metadata (screenshots, description, age rating)
- Any combination of the above

If nothing is provided, ask the user to share their `package.json`, entitlements `.plist` files, and `Info.plist`.

### Step 2 — Run static checks

For each file provided, run the relevant checks below.

#### Check: package.json / electron-builder config

```python
import json

with open('package.json') as f:
    pkg = json.load(f)

build = pkg.get('build', {})
mac = build.get('mac', {})
mas = build.get('mas', {})

checks = {
    'target_is_mas': any(
        (t if isinstance(t, str) else t.get('target','')) == 'mas'
        for t in (mac.get('target', []) if isinstance(mac.get('target'), list) else [mac.get('target','')])
    ),
    'hardened_runtime_false_for_mas': mac.get('hardenedRuntime') == False or 'hardenedRuntime' not in mac,
    'gatekeeper_assess_false': mac.get('gatekeeperAssess') == False,
    'provisioning_profile_set': bool(mac.get('provisioningProfile')),
    'entitlements_set': bool(mac.get('entitlements') or mas.get('entitlements')),
    'entitlements_inherit_set': bool(mac.get('entitlementsInherit') or mas.get('entitlementsInherit')),
    'category_set': bool(mac.get('category')),
    'bundle_id_set': bool(build.get('appId')),
}

for check, passed in checks.items():
    status = '✅' if passed else '❌'
    print(f"{status} {check}")
```

#### Check: entitlements.mas.plist

```python
import plistlib

with open('entitlements.mas.plist', 'rb') as f:
    ents = plistlib.load(f)

required = {
    'com.apple.security.app-sandbox': True,
    'com.apple.security.application-groups': None,  # must exist
}

# Entitlements incompatible with MAS
mas_incompatible = [
    'com.apple.security.cs.allow-jit',
    'com.apple.security.cs.allow-unsigned-executable-memory',
    'com.apple.security.cs.disable-library-validation',
]

print("=== Required entitlements ===")
sandbox = ents.get('com.apple.security.app-sandbox')
print(f"{'✅' if sandbox == True else '❌'} com.apple.security.app-sandbox = true")

app_groups = ents.get('com.apple.security.application-groups')
print(f"{'✅' if app_groups else '❌'} com.apple.security.application-groups set")

print("\n=== MAS-incompatible entitlements (should NOT be present) ===")
for key in mas_incompatible:
    present = key in ents
    print(f"{'❌ FOUND — REMOVE' if present else '✅ Absent'}: {key}")

print("\n=== Additional entitlements declared ===")
for key, val in ents.items():
    if key not in ['com.apple.security.app-sandbox', 'com.apple.security.application-groups']:
        print(f"  ℹ️  {key} = {val}")
```

#### Check: entitlements.mas.inherit.plist

```python
import plistlib

with open('entitlements.mas.inherit.plist', 'rb') as f:
    ents = plistlib.load(f)

sandbox = ents.get('com.apple.security.app-sandbox')
inherit = ents.get('com.apple.security.inherit')

print(f"{'✅' if sandbox == True else '❌'} com.apple.security.app-sandbox = true")
print(f"{'✅' if inherit == True else '❌'} com.apple.security.inherit = true")
print(f"{'⚠️  WARNING: inherit plist should not have extra entitlements' if len(ents) > 2 else '✅ No extra entitlements'}")
```

#### Check: Info.plist

```python
import plistlib

with open('Info.plist', 'rb') as f:
    info = plistlib.load(f)

required_keys = [
    'CFBundleIdentifier',
    'CFBundleName',
    'CFBundleDisplayName',
    'CFBundleShortVersionString',
    'CFBundleVersion',
    'CFBundleIconFile',
    'CFBundleIconName',
    'ElectronTeamID',
    'LSApplicationCategoryType',
]

permission_keys = {
    'NSCameraUsageDescription': 'camera',
    'NSMicrophoneUsageDescription': 'microphone',
    'NSLocationWhenInUseUsageDescription': 'location',
    'NSContactsUsageDescription': 'contacts',
    'NSCalendarsUsageDescription': 'calendars',
    'NSPhotoLibraryUsageDescription': 'photos',
}

print("=== Required Info.plist keys ===")
for key in required_keys:
    val = info.get(key)
    print(f"{'✅' if val else '❌'} {key}: {val or 'MISSING'}")

print("\n=== Privacy purpose strings ===")
for key, name in permission_keys.items():
    val = info.get(key)
    print(f"{'✅' if val else 'ℹ️  N/A'} {key}: {val or '(not declared)'}")

# Check bundle version increments are numeric
version = info.get('CFBundleVersion', '')
print(f"\n{'✅' if version.isdigit() else '⚠️  '} CFBundleVersion is numeric: {version}")
```

#### Check: source code for sandbox-incompatible patterns

```bash
# Run these against your source directory
echo "=== Checking for autoUpdater usage (disabled in MAS) ==="
grep -r "autoUpdater" src/ --include="*.js" --include="*.ts" -l

echo "=== Checking if process.mas guard is used ==="
grep -r "process\.mas" src/ --include="*.js" --include="*.ts" -l

echo "=== Checking for crashReporter (disabled in MAS) ==="
grep -r "crashReporter" src/ --include="*.js" --include="*.ts" -l

echo "=== Checking for shell.openExternal without user interaction ==="
grep -r "shell\.openExternal" src/ --include="*.js" --include="*.ts" -l

echo "=== Checking for remote code execution patterns ==="
grep -rn "eval\|new Function\|require('vm')\|execSync\|spawnSync" src/ --include="*.js" --include="*.ts"
```

#### Check: .app bundle (if available)

```bash
APP="YourApp.app"

echo "=== Quarantine attribute check ==="
xattr -l "$APP" | grep quarantine && echo "❌ QUARANTINE PRESENT — run: xattr -cr $APP" || echo "✅ No quarantine attribute"

echo "=== Code signature validity ==="
codesign --verify --deep --strict --verbose=2 "$APP" 2>&1 | tail -5

echo "=== Sandbox entitlement applied ==="
codesign -d --entitlements :- "$APP" 2>/dev/null | grep -i sandbox && echo "✅ Sandbox entitlement present" || echo "❌ Sandbox NOT in entitlements"

echo "=== ElectronTeamID in Info.plist ==="
/usr/libexec/PlistBuddy -c "Print ElectronTeamID" "$APP/Contents/Info.plist" 2>/dev/null && echo "✅" || echo "❌ ElectronTeamID MISSING"

echo "=== Unsigned binaries ==="
find "$APP" -type f \( -name "*.dylib" -o -name "*.so" -o -perm +111 \) 2>/dev/null | while read f; do
  codesign -dv "$f" 2>&1 | grep -q "not signed" && echo "❌ UNSIGNED: $f"
done
echo "Done scanning for unsigned binaries"

echo "=== spctl assessment ==="
spctl -a -vvv -t install "$APP" 2>&1
```

---

## Step 3 — Produce the Report

After all checks, output a structured report in this format:

```
# MAS Pre-Submission Report — [App Name] v[Version]
Generated: [date]

## ❌ BLOCKERS (will cause rejection)
- [Issue]: [Exact fix]

## ⚠️  WARNINGS (may cause rejection or delay)
- [Issue]: [Recommendation]

## ✅ PASSED
- [Check that passed]

## ℹ️  INFORMATIONAL
- [Notes about entitlements declared, cryptography, etc.]

## Next steps
1. [Ordered list of actions to take before submission]
```

---

## Step 4 — Common Fix Patterns

### Fix: App uses darwin build instead of MAS build
In `package.json`:
```json
"mac": {
  "target": [{ "target": "mas", "arch": "universal" }]
}
```

### Fix: autoUpdater used without process.mas guard
```js
// Wrap all autoUpdater calls:
if (!process.mas) {
  const { autoUpdater } = require('electron')
  autoUpdater.checkForUpdates()
}
```

### Fix: Missing ElectronTeamID
In `package.json` electron-builder config:
```json
"mac": {
  "extendInfo": {
    "ElectronTeamID": "YOUR_10_CHAR_TEAM_ID",
    "CFBundleIconName": "icon",
    "CFBundleIconFile": "icon.icns"
  }
}
```

### Fix: Quarantine attribute
```bash
xattr -cr YourApp.app
# Then re-sign
```

### Fix: Unsigned native node module
```bash
find YourApp.app -name "*.node" -o -name "*.dylib" | xargs -I {} \
  codesign -s "Apple Distribution: Your Name (TEAMID)" \
  --entitlements entitlements.mas.inherit.plist \
  --force --timestamp {}
```

### Fix: Missing privacy purpose string
Add to Info.plist (or `extendInfo` in electron-builder):
```json
"extendInfo": {
  "NSCameraUsageDescription": "This app uses the camera to...",
  "NSMicrophoneUsageDescription": "This app uses the microphone to..."
}
```

---

## Skill Decision Tree

```
User asks to check Electron app for MAS
        │
        ▼
Read knowledge base at ~/.claude/skills/electron-mas-knowledge-base.md
        │
        ▼
What did user provide?
  ├─ package.json → Run package.json checks
  ├─ .plist files → Run entitlements + Info.plist checks
  ├─ .app bundle  → Run bundle + codesign checks
  ├─ source code  → Run source pattern checks
  └─ Nothing yet  → Ask for package.json, entitlements plists, Info.plist
        │
        ▼
Run all applicable checks
        │
        ▼
Produce structured report (BLOCKERS / WARNINGS / PASSED / INFO)
        │
        ▼
Provide ordered fix list
```

---

## Key Rules Summary (quick reference)

| Rule | Requirement |
|---|---|
| Build target | Must be `mas`, not `darwin` |
| Sandbox | `com.apple.security.app-sandbox = true` in all entitlements |
| Inherit plist | All helpers/frameworks need sandbox + inherit |
| ElectronTeamID | Must be in Info.plist |
| No quarantine | `xattr -cr` before signing (required Feb 2026+) |
| No unsigned binaries | Every `.dylib`, `.so`, helper must be signed |
| autoUpdater | Guard with `process.mas` check |
| crashReporter | Guard with `process.mas` check |
| No auto-launch | No LaunchAgents, login items without consent |
| No code download | Cannot download/execute new code post-review |
| Privacy strings | NS*UsageDescription for every permission used |
| Account deletion | If accounts exist, must offer in-app deletion |
| Privacy policy | Must be linked in App Store Connect AND in app |
| Age rating | Answer honestly; screenshots must be 4+ regardless |
