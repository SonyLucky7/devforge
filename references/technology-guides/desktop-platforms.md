# Desktop Engineering Reference (Electron, Tauri, Native)

---

## 1. Electron Security & Architecture Checklist
- **BrowserWindow Hardening:**
  ```ts
  new BrowserWindow({
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
    },
  });
  ```
- **IPC Contract Discipline:** Expose a narrow typed surface via `contextBridge.exposeInMainWorld('api', ...)` — never expose raw `ipcRenderer.send` or `ipcRenderer.on`. Validate every `ipcMain.handle` payload with Zod and verify `event.senderFrame.url` origin.
- **Navigation & External Links:** Block unintended `will-navigate` and `setWindowOpenHandler` popups; only open explicitly validated `https://` URLs via `shell.openExternal`.
- **Memory & Startup:** Defer non-critical background windows, use `v8` snapshots/bundled ESM, clean up listeners on window close.

## 2. Tauri v2 Architecture & Capabilities
- Define explicit fine-grained capabilities in `src-tauri/capabilities/*.json` — grant only the exact plugins, commands, and scoped filesystem paths (`$APPDATA/*`) required.
- Use Rust `#[tauri::command]` with strongly typed Serde input/output structs and async commands (`tokio`) so the UI thread never freezes.
- Keep heavy local processing, SQLite (`rusqlite`/`sqlx`), and crypto inside Rust; keep the webview focused on rendering.

## 3. Native Toolkits (SwiftUI macOS, WinUI 3 / .NET, Qt)
- Respect platform conventions: macOS menu bar + `Cmd` shortcuts + Spotlight/Share extensions; Windows Fluent Design + MSIX/WiX installers + Jump Lists; Linux XDG Base Directory Specification (`XDG_CONFIG_HOME`, `XDG_DATA_HOME`).
- Persist window bounds safely (clamping back onto visible monitors if a secondary display is unplugged).

## 4. Code Signing, Installers & Verified Auto-Updates
- **macOS:** Sign `.app` with Developer ID Application certificate (hardened runtime + entitlements), notarize with Apple `notarytool`, staple ticket to `.dmg`/`.pkg`.
- **Windows:** Sign executables and MSI/NSIS/MSIX installers with Authenticode certificate (cloud HSM / Azure Trusted Signing) to avoid SmartScreen blocks.
- **Auto-Update:** Serve signed update manifests over HTTPS only (`electron-updater` / Tauri updater with Ed25519 signature verification), prompt or apply safely on restart, and keep a clean rollback path.
