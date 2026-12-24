# Installation Guide

UACMS installs through a single CLI package (`universal-ai-coding`, alias `uacms`) with zero external runtime downloads.

## Prerequisites

- **Node.js `>=20.0.0`** (`node -v` to check)
- Any supported OS: Windows 10/11, macOS, or Linux

---

## 1. Interactive Terminal Installation (Recommended)

Run:

```bash
npx universal-ai-coding install
```

### Walkthrough of the 7 Interactive Steps

1. **Welcome Banner:** Introduces UACMS and confirms offline, zero-script packaging.
2. **Automatic AI Agent Detection:** Scans home config markers (`~/.claude`, `~/.gemini/antigravity`, `~/.cursor`, `~/.codex`, `~/.copilot`, `~/.codeium/windsurf`, etc.), project markers, environment variables, and `PATH` binaries to detect which AI coding agents you already use.
3. **Agent Selection:** Choose one of:
   - **Install for all detected agents (Recommended)**
   - **Choose specific AI coding agents interactively** (multi-select across all 14 agents, with detected ones pre-checked)
   - **Select all verified AI coding agents**
   - **Skip agent integration** (installs portable `./uacms` master skill folder locally)
4. **Installation Scope:**
   - **Current project only:** Commits/scopes UACMS to the active repository.
   - **Global installation for current user:** Available across every project on your machine.
   - **Custom installation directory:** Installs to any explicit directory path you provide.
5. **Interactive Skill Selection:** Choose directly in the terminal:
   - **Complete UACMS Library (all 23 skills)** — recommended default.
   - **Select individual skills interactively** — toggle any combination of the 23 modules (the core router always stays enabled).
   - **Curated Preset Bundle:** `fullstack-web`, `mobile-backend`, `game-dev`, `ai-security`, or `core-only`.
6. **Pre-Flight Review, Estimated Time & Confirmation:** Displays exact selected agents, resolved target directories, enabled skills, file count & disk estimate, **dynamic estimated install time** (with a time-saving advisory telling you whether it finishes in ~1 second locally or if you can step away and return later), `0` external downloads, and live security verification status before asking for explicit confirmation.
7. **Installation Summary:** Reports successful targets, configured agents, **actual measured install duration**, any skipped/unsupported configurations, safety backup path, and copy-paste commands for invoking, testing routing, updating, and uninstalling.

---

## 2. Non-Interactive & CI Flags

```bash
# Project-level install for auto-detected agents (all 23 skills)
npx universal-ai-coding install --all-detected --scope project --yes

# Global install for Claude Code + Google Antigravity
npx universal-ai-coding install --agents claude-code,antigravity --scope global --yes

# Project install with a specific preset
npx universal-ai-coding install --agents cursor,codex --preset fullstack-web --scope project --yes

# Project install with specific individual skills
npx universal-ai-coding install --agents claude-code --modules frontend-engineering,database-engineering,security-engineering --scope project --yes

# Custom directory install
npx universal-ai-coding install --agents universal --scope custom --dir ./tools/ai-skills --yes

# Local-only portable install without modifying agent folders
npx universal-ai-coding install --local-only --yes

# Dry-run preview (zero filesystem writes)
npx universal-ai-coding install --all-detected --dry-run --yes

# Skip companion rule files (.cursor/rules/uacms.mdc, Copilot managed block, etc.)
npx universal-ai-coding install --agents cursor,github-copilot --no-companion-rules --yes
```

---

## 3. Installing Directly from GitHub (`SonyLucky7/devforge`)

Before or alongside npm publishing, you can install straight from the repository:

```bash
git clone https://github.com/SonyLucky7/devforge.git
cd devforge
npm install
npm run build
node dist/installer/index.js install
```

---

## 4. Invoking UACMS After Installation

- Most agents (Claude Code, Google Antigravity, Cursor, Codex, Gemini CLI, GitHub Copilot, OpenCode, Windsurf, Cline, Roo Code) automatically discover `SKILL.md` in their skills folder and trigger UACMS whenever you ask a software engineering question.
- You can also invoke it explicitly in any prompt: *"Use UACMS to architect and implement..."*
- Test routing locally anytime:
  ```bash
  npx universal-ai-coding route "Build a NestJS API with PostgreSQL and JWT auth"
  ```
