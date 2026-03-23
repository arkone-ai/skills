# Electron Mac App Store — Pre-Submission Knowledge Base

> **Purpose:** Complete reference for checking an Electron macOS app before submitting to the Mac App Store (MAS). Synthesises Apple's App Review Guidelines, Electron's official MAS submission guide, sandbox requirements, and common rejection causes specific to Electron apps.
>
> **Last updated against:** Apple App Review Guidelines Feb 6, 2026 · Electron MAS Guide (latest)

---

## Table of Contents

1. [MAS vs Developer ID Distribution — Key Differences](#1-mas-vs-developer-id-distribution)
2. [Certificates & Provisioning Profiles](#2-certificates--provisioning-profiles)
3. [App Sandbox — Mandatory for MAS](#3-app-sandbox--mandatory-for-mas)
4. [Entitlements Reference](#4-entitlements-reference)
5. [Code Signing Checklist](#5-code-signing-checklist)
6. [Bundle Structure Requirements](#6-bundle-structure-requirements)
7. [App Review Guidelines — Mac-Specific Rules (§2.4.5)](#7-app-review-guidelines--mac-specific-rules)
8. [App Review Guidelines — Universal Rules That Commonly Catch Electron Apps](#8-universal-rules-that-commonly-catch-electron-apps)
9. [Info.plist Requirements](#9-infoplist-requirements)
10. [Metadata & App Store Connect Checklist](#10-metadata--app-store-connect-checklist)
11. [MAS Build Limitations (Disabled Electron Modules)](#11-mas-build-limitations)
12. [Cryptographic Export Compliance](#12-cryptographic-export-compliance)
13. [Common Electron-Specific Rejection Causes](#13-common-electron-specific-rejection-causes)
14. [Pre-Submission Test Commands](#14-pre-submission-test-commands)
15. [Upcoming Apple Requirements to Watch](#15-upcoming-apple-requirements-to-watch)

---

## 1. MAS vs Developer ID Distribution

| Requirement | Mac App Store (MAS) | Developer ID (outside MAS) |
|---|---|---|
| Certificate | Apple Distribution | Developer ID Application |
| App Sandbox | **Mandatory** | Optional but recommended |
| Electron build | **MAS build only** (`mas` target) | Standard darwin build or MAS build |
| Notarization | Not required (Apple reviews instead) | **Mandatory** since macOS 10.15 |
| Hardened Runtime | Not required for MAS | Required for notarization |
| `autoUpdater` module | **Disabled** in MAS build | Available |
| `crashReporter` module | **Disabled** in MAS build | Available |
| Background auto-launch | Not allowed without consent | Not allowed without consent |
| Third-party installers | **Forbidden** | Allowed |
| Updates mechanism | **Must use MAS only** | Can use own updater |

---

## 2. Certificates & Provisioning Profiles

### Required certificates (via Xcode → Accounts → Manage Certificates)

| Certificate | Purpose |
|---|---|
| Apple Development | Local dev/test builds (runs only on registered devices) |
| Apple Distribution | Final MAS submission build (cannot run directly; Apple re-signs on download) |

> **Legacy names:** "Apple Distribution" was previously "3rd Party Mac Developer Application" / "Mac App Distribution". "Apple Development" was "Mac Developer" / "Development".

### Provisioning profiles

| Profile type | When needed |
|---|---|
| Mac App Development | Testing on local machine before submission |
| Mac App Store | Final distribution build |

Profiles expire after **1 year** — check before building a release:
```bash
# Check expiry of embedded profile
security cms -D -i YourApp.app/Contents/embedded.provisionprofile | grep ExpirationDate
```

### Certificate type → Electron build matrix

| Certificate | Electron build |
|---|---|
| Apple Development | MAS build only (sandbox required) |
| Apple Distribution | MAS build only (sandbox required) |
| Developer ID Application | Normal darwin OR MAS build |

---

## 3. App Sandbox — Mandatory for MAS

**The standard `darwin` Electron build will fail to launch under App Sandbox. You must use the `mas` target.**

In `electron-builder` `package.json`:
```json
"mac": {
  "target": [{ "target": "mas", "arch": "universal" }],
  "hardenedRuntime": false,
  "gatekeeperAssess": false,
  "provisioningProfile": "build/mac/MacAppStore.provisionprofile",
  "entitlements": "build/mac/entitlements.mas.plist",
  "entitlementsInherit": "build/mac/entitlements.mas.inherit.plist"
}
```

> Note: `hardenedRuntime` is `false` for MAS (it's a notarization requirement for Developer ID, not MAS). `gatekeeperAssess: false` skips pre-sign Gatekeeper check since the app isn't notarized yet.

### App Sandbox what it restricts by default (without entitlements)
- No outgoing/incoming network connections
- No access to files outside the container
- No access to camera, microphone, contacts, calendars
- No inter-process communication outside approved channels
- No JIT compilation (relevant to Electron's V8 engine)

---

## 4. Entitlements Reference

### Minimum required entitlements

**`entitlements.mas.plist`** (main app bundle):
```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>com.apple.security.app-sandbox</key>
  <true/>
  <key>com.apple.security.application-groups</key>
  <array>
    <string>TEAM_ID.your.bundle.id</string>
  </array>
</dict>
</plist>
```

**`entitlements.mas.inherit.plist`** (all binaries, frameworks, dylibs):
```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>com.apple.security.app-sandbox</key>
  <true/>
  <key>com.apple.security.inherit</key>
  <true/>
</dict>
</plist>
```

### Common additional entitlements

| Entitlement key | When needed |
|---|---|
| `com.apple.security.network.client` | Outgoing network connections (connect to server) |
| `com.apple.security.network.server` | Incoming connections (listening socket) |
| `com.apple.security.files.user-selected.read-only` | `dialog.showOpenDialog` — read files user picks |
| `com.apple.security.files.user-selected.read-write` | `dialog.showSaveDialog` — read/write user-picked files |
| `com.apple.security.files.downloads.read-write` | Read/write Downloads folder |
| `com.apple.security.assets.pictures.read-write` | Access Pictures folder |
| `com.apple.security.device.camera` | Camera access |
| `com.apple.security.device.microphone` | Microphone access |
| `com.apple.security.personal-information.contacts` | Contacts access |
| `com.apple.security.personal-information.calendars` | Calendar access |
| `com.apple.security.personal-information.location` | Location services |
| `com.apple.security.automation.apple-events` | Send Apple Events to other apps |
| `com.apple.security.cs.allow-jit` | Allow JIT (needed by Electron's V8 — **for Developer ID/notarization only**) |
| `com.apple.security.cs.allow-unsigned-executable-memory` | Unsigned executable memory (Electron ≤11 only; **do not use on Electron 12+**) |

> ⚠️ **Do not request entitlements your app doesn't use.** Apple will reject apps that claim unnecessary permissions.

> ⚠️ **`com.apple.security.cs.allow-jit` and `com.apple.security.cs.allow-unsigned-executable-memory` are for hardened runtime (Developer ID / notarization) — NOT for MAS builds.** MAS sandbox handles this differently.

### Entitlements for temporary exception entitlements
If you need a temporary exception entitlement (e.g., `com.apple.security.temporary-exception.*`), you must explain each one in App Store Connect's App Sandbox Information field during submission. Apps using unexplained temporary exceptions will be rejected.

---

## 5. Code Signing Checklist

Every executable binary, framework, and dylib inside the `.app` bundle must be signed. This is a common cause of MAS rejection for Electron apps because `node_modules` may contain unsigned native binaries.

### Sign order (innermost → outermost)
1. Sign all `.dylib` files inside `Frameworks/`
2. Sign `Electron Framework.framework` and its helpers
3. Sign each `YourApp Helper*.app` inside `Frameworks/`
4. Sign the main `YourApp.app` bundle last

### Using `@electron/osx-sign` (recommended)
```js
const { signAsync } = require('@electron/osx-sign')

await signAsync({
  app: '/path/to/YourApp.app',
  identity: 'Apple Distribution',
  optionsForFile: (filePath) => ({
    entitlements: filePath.includes('Helper') 
      ? './entitlements.mas.inherit.plist' 
      : './entitlements.mas.plist'
  })
})
```

### Manual signing script pattern
```bash
APP_PATH="./YourApp.app"
APP_KEY="3rd Party Mac Developer Application: Your Name (TEAMID)"
FRAMEWORKS="$APP_PATH/Contents/Frameworks"
CHILD_PLIST="./entitlements.mas.inherit.plist"
PARENT_PLIST="./entitlements.mas.plist"

# Sign frameworks and helpers first
codesign -s "$APP_KEY" -f --entitlements "$CHILD_PLIST" \
  "$FRAMEWORKS/Electron Framework.framework/Versions/A/Electron Framework"
codesign -s "$APP_KEY" -f --entitlements "$CHILD_PLIST" \
  "$FRAMEWORKS/Electron Framework.framework/Versions/A/Libraries/libffmpeg.dylib"
codesign -s "$APP_KEY" -f --entitlements "$CHILD_PLIST" \
  "$FRAMEWORKS/Electron Framework.framework"
codesign -s "$APP_KEY" -f --entitlements "$CHILD_PLIST" \
  "$FRAMEWORKS/YourApp Helper.app/Contents/MacOS/YourApp Helper"
codesign -s "$APP_KEY" -f --entitlements "$CHILD_PLIST" \
  "$FRAMEWORKS/YourApp Helper.app"
# Repeat for (GPU), (Plugin), (Renderer) helpers

# Sign the main app bundle last
codesign -s "$APP_KEY" -f --entitlements "$PARENT_PLIST" "$APP_PATH"
```

### Verify signing
```bash
# Check the main app
codesign -dvvv YourApp.app

# Check all binaries are signed
codesign --verify --deep --strict YourApp.app

# Check for unsigned binaries (should return nothing)
find YourApp.app -type f \( -name "*.dylib" -o -name "*.framework" -o -perm +111 \) \
  | xargs -I {} codesign -dv {} 2>&1 | grep "not signed"
```

---

## 6. Bundle Structure Requirements

Per **App Review Guideline §2.4.5** for Mac App Store apps:

| Requirement | Details |
|---|---|
| Sandboxed | Must use App Sandbox (`com.apple.security.app-sandbox = true`) |
| Xcode packaging | Must use Apple-provided toolchain; no third-party installers |
| Self-contained | Single `.app` bundle; cannot install code/resources to shared locations (e.g. `/usr/local`, `/Library`) |
| No auto-launch | Must not add Login Items, launch agents, or cron jobs without explicit user consent |
| No Dock icons | Must not auto-add icons to Dock or leave shortcuts on Desktop |
| No code injection | Cannot download/install new code or resources that change functionality post-review |
| No root escalation | Cannot request root privileges or use setuid |
| No license screens | Cannot show license key screens at launch or implement own copy protection |
| MAS-only updates | Must use Mac App Store for updates; no in-app updaters (autoUpdater is disabled) |
| Current OS SDK | Must target currently shipping macOS; no deprecated APIs (e.g. Java) |
| Single bundle | All language/localization support must be in one app bundle |
| IPv6 | Must function on IPv6-only networks |

### Shared locations that will trigger rejection
- `/usr/local/bin` — no binaries here
- `/Library/LaunchAgents` or `/Library/LaunchDaemons` — no daemons
- `/Applications` (other than the app itself) — no other app installations
- Any path outside `~/Library/Containers/your.bundle.id/` — sandbox violation

---

## 7. App Review Guidelines — Mac-Specific Rules

### §2.4.5 — Mac App Store Additional Requirements (verbatim checklist)

- **(i)** Appropriately sandboxed; follows macOS File System Documentation; uses macOS APIs (not direct filesystem access) for modifying user data in other apps (bookmarks, Address Book, Calendar)
- **(ii)** Packaged with Xcode technologies; no third-party installers; self-contained single bundle; cannot install code/resources to shared locations
- **(iii)** No auto-launch at startup/login without consent; no processes continuing after quit without consent; no auto-Dock icons; no Desktop shortcuts
- **(iv)** Cannot download/install standalone apps, kexts, additional code, or resources that change app functionality
- **(v)** Cannot request root privileges or use setuid
- **(vi)** Cannot show license screen at launch; no license key requirement; no custom copy protection
- **(vii)** Must use Mac App Store for updates
- **(viii)** Must run on currently shipping OS; no deprecated/optionally installed technologies (e.g. Java)
- **(ix)** All language/localization in single app bundle

### §2.5.1 — Public APIs only
Must use public APIs only. Apps must run on the currently shipping OS. No use of private/undocumented APIs.

### §2.5.2 — Self-contained bundle
Cannot read/write outside the designated container area. Cannot download, install, or execute code that changes features post-review. (Exception: educational apps for executable code teaching.)

### §2.5.3 — No malicious code
Apps transmitting viruses, code that disrupts normal OS operation will be rejected.

### §2.5.4 — Background services
Multitasking apps may only use background services for intended purposes (VoIP, audio playback, location, task completion, local notifications).

---

## 8. Universal Rules That Commonly Catch Electron Apps

### §2.1 — App Completeness
- No placeholder text, empty URLs, disabled backends
- Include demo account credentials in Review Notes if login is required
- In-app purchases must be functional and visible to reviewer

### §2.3.1 — Accurate Metadata / No Hidden Features
- All features must be documented in Notes for Review
- Cannot market features the app doesn't actually have
- Cannot promote a false price

### §4.2 — Minimum Functionality
- App must do more than wrap a website
- Must be useful, unique, and "app-like"
- Cannot be merely a marketing brochure or collection of links

### §4.2.3(i) — Self-contained
App must work without requiring another app to be installed.

### §2.4.2 — Power Efficiency
App must not rapidly drain battery, generate excessive heat, or run unrelated background processes (e.g. crypto mining).

### §5.1.1 — Privacy Policy
- Must include a privacy policy link in App Store Connect AND within the app
- Must describe what data is collected, how it's used, third parties with access, data retention/deletion policy

### §5.1.1(v) — Account Deletion
If your app supports account creation, it **must also offer account deletion within the app** (required since June 2022).

### §5.1.2(i) — Data Sharing
Cannot share user data with third parties (including third-party AI services) without explicit user permission and disclosure.

### §1.5 — Developer Contact Info
App and its Support URL must include easy-to-find contact information.

### §1.6 — Data Security
Must implement appropriate security measures for user data.

---

## 9. Info.plist Requirements

### Required keys for MAS Electron apps

| Key | Value | Notes |
|---|---|---|
| `CFBundleIdentifier` | `com.yourcompany.yourapp` | Must match App ID in Apple Developer portal |
| `CFBundleName` | App name | Must match App Store listing |
| `CFBundleDisplayName` | App display name | Shown in Finder/Dock |
| `CFBundleShortVersionString` | e.g. `1.2.3` | Visible version number |
| `CFBundleVersion` | e.g. `1` | Build number; must increment each submission |
| `CFBundleIconFile` | `icon.icns` | Required |
| `CFBundleIconName` | `icon` | Required (absence causes "Missing CFBundleIconName" error) |
| `ElectronTeamID` | Your 10-char Team ID | **Electron-specific requirement** — added automatically by `@electron/osx-sign` if not present |
| `LSApplicationCategoryType` | e.g. `public.app-category.productivity` | Required for MAS |
| `NSHumanReadableCopyright` | Copyright string | Recommended |

### Privacy purpose strings (required when requesting permission)

| Permission | Info.plist key |
|---|---|
| Camera | `NSCameraUsageDescription` |
| Microphone | `NSMicrophoneUsageDescription` |
| Location | `NSLocationWhenInUseUsageDescription` |
| Contacts | `NSContactsUsageDescription` |
| Calendar | `NSCalendarsUsageDescription` |
| Photos | `NSPhotoLibraryUsageDescription` |
| Desktop folder | `NSDesktopFolderUsageDescription` |
| Documents folder | `NSDocumentsFolderUsageDescription` |
| Downloads folder | `NSDownloadsFolderUsageDescription` |
| Removable volumes | `NSRemovableVolumesUsageDescription` |
| Network volumes | `NSNetworkVolumesUsageDescription` |

> Missing a purpose string when your app requests that permission = **immediate rejection**.

### App category values (LSApplicationCategoryType)

Common values: `public.app-category.business`, `public.app-category.developer-tools`, `public.app-category.education`, `public.app-category.entertainment`, `public.app-category.finance`, `public.app-category.games`, `public.app-category.graphics-design`, `public.app-category.healthcare-fitness`, `public.app-category.lifestyle`, `public.app-category.medical`, `public.app-category.music`, `public.app-category.news`, `public.app-category.photography`, `public.app-category.productivity`, `public.app-category.reference`, `public.app-category.social-networking`, `public.app-category.sports`, `public.app-category.travel`, `public.app-category.utilities`, `public.app-category.video`, `public.app-category.weather`

---

## 10. Metadata & App Store Connect Checklist

### Before uploading

- [ ] App name ≤ 30 characters
- [ ] Subtitle doesn't reference other apps, prices, or unverifiable claims
- [ ] Keywords don't include trademarked terms, competitor names, or irrelevant phrases
- [ ] Screenshots show app in use (not splash screen or login page only)
- [ ] Screenshots are 4+ age-rated even if app is rated higher (no guns, gruesome content)
- [ ] Preview video uses only actual screen captures of the app
- [ ] Age rating questions answered honestly (mismatch → rejection + potential regulator inquiry)
- [ ] Privacy policy URL populated in App Store Connect
- [ ] Privacy nutrition label (data types) accurately filled out
- [ ] Support URL active and reachable
- [ ] `What's New` text accurately describes changes (significant changes cannot use generic text)
- [ ] If app has login: demo account credentials in Review Notes with backend live during review
- [ ] If in-app purchases exist: complete, functional, and visible to reviewer
- [ ] If temporary sandbox exception entitlements: explained in App Sandbox information field
- [ ] Encryption/export compliance answered (Electron uses AES, RSA, etc. — see §12)

### App version numbers
- `CFBundleShortVersionString` (version): Visible to users; use semantic versioning
- `CFBundleVersion` (build): Must be higher than any previously uploaded build; integers only

---

## 11. MAS Build Limitations

The following Electron modules are **disabled** in the MAS build due to App Sandbox:

| Module | Status | Alternative |
|---|---|---|
| `autoUpdater` | ❌ Disabled | Users update through Mac App Store |
| `crashReporter` | ❌ Disabled | Use macOS crash reports in Xcode Organizer |

The following behaviors are **changed** in MAS:

| Feature | Change |
|---|---|
| Video capture | May not work on some machines |
| Accessibility features | Certain features may not work |
| DNS change awareness | App will not be notified of DNS changes |

---

## 12. Cryptographic Export Compliance

Electron uses cryptography. You will be asked about export compliance in App Store Connect. Electron uses:
**AES, HMAC, ECDSA, ECDH, HKDF, PBKDF2, RSA, SHA, Blowfish, CAST, DES, DH, DSA, EC, IDEA, MD2, MD4, MD5, MDC2, RC2, RC4, RC5, RIPEMD**

In most cases, you should answer:
- "Does your app use encryption?" → **Yes**
- "Does it qualify for exemption under US export regulations (EAR)?": If your app only uses standard encryption (HTTPS, etc.) and is not a security tool → likely **Yes** (qualifies for EAR exemption)
- Consult Apple's [encryption export compliance docs](https://help.apple.com/app-store-connect/#/devc3f64248f) and a lawyer if exporting to restricted countries

---

## 13. Common Electron-Specific Rejection Causes

| Issue | Cause | Fix |
|---|---|---|
| App uses standard darwin build | Only MAS build works under sandbox | Change build target to `mas` |
| Unsigned binaries in bundle | Native node modules or dylibs not signed | Sign all executables before packaging |
| Missing `ElectronTeamID` in Info.plist | Not added by signing tool | Add manually or use `@electron/osx-sign` v0.5+ |
| App crashes at launch | Sandbox blocks a required resource | Add appropriate entitlement; check Console.app |
| `autoUpdater` crashes | Module disabled in MAS build | Remove or guard with `process.mas` check |
| Private API usage | Electron internals sometimes call private APIs | Use latest stable Electron; check rejection notes |
| App downloads/executes code | Violates §2.5.2 | Remove or sandbox all code execution |
| Background process survives quit | Violates §2.4.5(iii) | Ensure all helpers terminate on app quit |
| Uses Java or deprecated runtime | Violates §2.4.5(viii) | Replace with native or Node.js equivalent |
| No privacy purpose strings | Rejected if requesting any permission | Add all `NS*UsageDescription` keys |
| Missing `CFBundleIconName` | App Store Connect upload error | Add to `extendInfo` in electron-builder config |
| Quarantine attribute on files | Blocks upload since Feb 2026 | `xattr -cr YourApp.app` before signing |
| `com.apple.quarantine` xattr present | New requirement (Feb 2026) | Remove with `xattr -d com.apple.quarantine` recursively |
| Temporary entitlements not explained | Review Notes incomplete | Add explanation per entitlement in App Store Connect |
| In-app purchases use non-IAP payment | Violates §3.1.1 | Use StoreKit for all digital goods |
| No account deletion option | Violates §5.1.1(v) | Add in-app account deletion flow |

### Check for `process.mas` before using unavailable APIs
```js
if (!process.mas) {
  // Safe to use autoUpdater, crashReporter, etc.
  const { autoUpdater } = require('electron')
  autoUpdater.checkForUpdates()
}
```

---

## 14. Pre-Submission Test Commands

```bash
# 1. Remove quarantine attribute (required since Feb 2026)
xattr -cr YourApp.app

# 2. Verify code signature integrity
codesign --verify --deep --strict --verbose=2 YourApp.app

# 3. Check sandbox entitlements are applied
codesign -d --entitlements :- YourApp.app

# 4. Verify sandbox is enabled
codesign -dvvv YourApp.app 2>&1 | grep -i sandbox

# 5. Verify all frameworks and helpers are signed
find YourApp.app -name "*.framework" -o -name "*.dylib" -o -name "*Helper*" | \
  xargs -I {} codesign -dvvv {} 2>&1 | grep "Authority\|not signed"

# 6. Check for unsigned binaries (should produce no output)
find YourApp.app -type f -perm +111 | \
  xargs -I {} sh -c 'codesign -dv {} 2>&1 | grep -l "not signed"'

# 7. Validate against MAS policies (spctl)
spctl -a -vvv -t install YourApp.app

# 8. Check Info.plist has required keys
/usr/libexec/PlistBuddy -c "Print CFBundleIdentifier" YourApp.app/Contents/Info.plist
/usr/libexec/PlistBuddy -c "Print ElectronTeamID" YourApp.app/Contents/Info.plist
/usr/libexec/PlistBuddy -c "Print LSApplicationCategoryType" YourApp.app/Contents/Info.plist

# 9. Check provisioning profile expiry
security cms -D -i YourApp.app/Contents/embedded.provisionprofile | grep ExpirationDate

# 10. Validate pkg (if packaging as .pkg)
pkgutil --check-signature YourApp.pkg
```

---

## 15. Upcoming Apple Requirements to Watch

- **macOS apps must not include `com.apple.quarantine` xattr** — Required since February 2026. Run `xattr -cr` before signing.
- **Age rating system update** — New age rating questions; respond by January 31, 2026 to avoid submission interruption. Applies to iOS 26, iPadOS 26, macOS Tahoe 26 and later.
- **Xcode 16 required** — Apps uploaded to App Store Connect must be built with Xcode 16 or later using an SDK for iOS 18 / macOS (latest).
- **SHA-256 certificate** — App Store receipts use SHA-256. If doing on-device receipt validation, ensure SHA-256 support; or use `AppTransaction`/`Transaction` APIs.

---

## Key References

| Source | URL |
|---|---|
| Apple App Review Guidelines | https://developer.apple.com/app-store/review/guidelines/ |
| Electron MAS Submission Guide | https://www.electronjs.org/docs/latest/tutorial/mac-app-store-submission-guide |
| App Sandbox documentation | https://developer.apple.com/documentation/security/app-sandbox |
| Entitlement Key Reference | https://developer.apple.com/documentation/bundleresources/entitlements |
| Upcoming Requirements | https://developer.apple.com/news/upcoming-requirements/ |
| Human Interface Guidelines | https://developer.apple.com/design/human-interface-guidelines/ |
| App Store Connect Help | https://developer.apple.com/help/app-store-connect/ |
| Encryption Export Compliance | https://help.apple.com/app-store-connect/#/devc3f64248f |
| @electron/osx-sign | https://github.com/electron/osx-sign |
| @electron/notarize | https://github.com/electron/notarize |
