---
name: desktop-engineering
description: Use when building cross-platform or native desktop applications with Electron, Tauri, Qt, SwiftUI macOS, WinUI, or .NET MAUI, including IPC security, native menus/tray, offline storage, code signing, installers, and auto-updates.
license: MIT
metadata:
  module: desktop-engineering
  tier: optional-heavy
  version: "1.0.0"
  references: "references/technology-guides/desktop-platforms.md"
---

# Desktop Engineering

## Core Principle
Desktop applications run with the user's full OS privileges. Isolate UI rendering from privileged OS APIs through narrow, schema-validated IPC boundaries, respect native OS ergonomics, and treat code signing and update verification as mandatory security controls.

## Framework Selection
- **Tauri (Rust backend + Web UI):** Smallest binary footprint, lower RAM, strong default capability-based permission model; ideal for modern cross-platform developer/productivity apps.
- **Electron (Chromium + Node.js):** Consistent rendering across Windows/macOS/Linux and full Node ecosystem access; requires strict hardening and memory discipline.
- **Native (SwiftUI/AppKit macOS, WinUI 3/.NET Windows, Qt/GTK Linux):** Best OS integration, lowest resource usage, accessibility fidelity when targeting one platform or heavy native workloads.

## Mandatory Desktop Security Hardening
- **Electron:** `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`, strict Content Security Policy (CSP), disable `allowRunningInsecureContent`, validate every IPC channel argument and sender origin (`event.senderFrame`), never call `shell.openExternal` on unvalidated URLs (allowlist `https:`/`mailto:` only).
- **Tauri:** Enforce least-privilege capability scopes (explicit filesystem path allowlists, domain allowlists for HTTP/shell), validate all command payloads with Serde.
- **Secrets:** Store credentials in OS keychains (Windows Credential Manager, macOS Keychain, Linux Secret Service) — never plaintext JSON in `AppData`/`~/.config`.

## Native UX, Packaging & Updates
1. **OS Ergonomics:** Native keyboard shortcuts (`Cmd` on macOS vs `Ctrl` on Windows/Linux), window state persistence, multi-monitor DPI scaling, system tray/menu integration, native file dialogs, and dark/light OS theme sync.
2. **Local Persistence:** SQLite (WAL mode) or structured atomic file storage inside standard OS app-data directories (`app.getPath('userData')` / XDG).
3. **Distribution & Auto-Update:** Signed installers (macOS Developer ID + notarization, Windows Authenticode EV/OV, Linux AppImage/deb/rpm/Flatpak) with cryptographically verified auto-updates over HTTPS and staged rollout channels.

## Deep Reference (Load On Demand)
Read `references/technology-guides/desktop-platforms.md` for Electron/Tauri hardening configs, IPC patterns, and cross-platform packaging pipelines.
