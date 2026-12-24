# Troubleshooting Guide

| Symptom | Root Cause | Exact Fix |
| :--- | :--- | :--- |
| **`Node.js version unsupported` or ESM syntax error** | Running Node `< 20` | Upgrade to Node.js `>= 20.0.0` (`node -v`). |
| **My AI coding agent was not auto-detected** | Agent config folder hasn't been created yet or uses a custom path | Choose *"Choose specific AI coding agents interactively"* in Step 3, or pass `--agents <id>` explicitly. For custom Claude/Codex paths, set `CLAUDE_CONFIG_DIR` or `CODEX_HOME`. |
| **Update paused with `local modifications detected`** | One or more managed UACMS files were edited locally since installation | Inspect the listed modified files. Copy customizations into your own project rule file, then re-run with `--force` (automatic backup is created first). |
| **Antigravity global skills not showing up** | Antigravity IDE / `agy` reads global skills from `~/.gemini/config/skills`, not `~/.agents/skills` | Select `antigravity` (not only `universal`) when running global install. |
| **Windows PowerShell command chaining error (`&&`)** | Windows PowerShell 5.1 does not support `&&` | Run each command on its own line or separate with `;`. |
| **`audit` reports `checksums.json` mismatch** | A skill or reference file was edited locally in the UACMS repo | Run `npm run update:checksums` after intentional edits, then re-run `npm run verify`. |
| **`Security violation: path escapes authorized root`** | Custom path or symlink attempted to target a location outside the authorized install root | Pass a clean target path without `..` escapes or external symlinks. |
| **Installer fails mid-write due to file lock/permissions** | Another process locked a target file | UACMS automatically rolls back partial writes. Close the locking editor/process and re-run `install` (installation is idempotent). |
