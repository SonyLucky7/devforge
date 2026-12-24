# Uninstalling UACMS

UACMS uninstall is strictly **manifest-driven** (`uacms-manifest.json`): it removes **only** files and delimited Markdown blocks that UACMS itself created, preserving all user-created files and custom rules.

---

## Commands

```bash
# Preview what would be removed (zero deletions)
npx universal-ai-coding uninstall --scope project --dry-run

# Uninstall from current project
npx universal-ai-coding uninstall --scope project

# Uninstall global user installation
npx universal-ai-coding uninstall --scope global

# Uninstall from a custom directory
npx universal-ai-coding uninstall --scope custom --dir ./path/to/custom-dir

# Uninstall a local-only ./uacms installation
npx universal-ai-coding uninstall --local-only
```

---

## What Is Removed vs Preserved

| Artifact | Uninstall Behavior |
| :--- | :--- |
| UACMS-managed `SKILL.md`, `core/`, `skills/`, `references/`, `LICENSE`, notices | Removed safely after path-containment and symlink verification |
| Dedicated companion rule files created by UACMS (e.g., `.cursor/rules/uacms.mdc`, `.clinerules/uacms.md`) | Removed only if listed in `uacms-manifest.json` |
| Shared instruction files with UACMS delimited block (e.g., `.github/copilot-instructions.md`) | Strips ONLY `<!-- UACMS:START ... -->` through `<!-- UACMS:END -->`; all your own rules remain intact |
| Any custom files you created inside `.agents/skills/uacms/` or `.claude/skills/` | **Preserved untouched** and listed in the uninstall summary |
| Timestamped safety backups in `.uacms-backup/` | Kept until you choose to delete them manually |
