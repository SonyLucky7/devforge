# Supported AI Coding Agents

UACMS maintains a validated capability registry in [`agents/agent-registry.json`](../agents/agent-registry.json) that clearly distinguishes **Verified** support from **Experimental** support and accounts for each agent's real directory conventions.

---

## Agent Capability Matrix

| ID | Agent | Support Level | Project Skills Dir | Global Skills Dir | Companion Rule / Block | Detection Signals |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| `claude-code` | Claude Code | **Verified** | `.claude/skills/uacms` | `${CLAUDE_CONFIG_DIR:-~/.claude}/skills/uacms` | `CLAUDE.md` | `~/.claude`, `.claude`, `CLAUDE_CONFIG_DIR`, `claude` CLI |
| `antigravity` | Google Antigravity | **Verified** | `.agents/skills/uacms` | `~/.gemini/config/skills/uacms` | `GEMINI.md` | `~/.gemini/antigravity`, `~/.gemini/config/skills`, `.agents`, `agy` CLI |
| `antigravity-cli` | Antigravity CLI (`agy`) | **Verified** | `.agents/skills/uacms` | `~/.agents/skills/uacms` | `AGENTS.md` | `~/.gemini/antigravity-cli`, `agy` CLI |
| `cursor` | Cursor | **Verified** | `.agents/skills/uacms` | `~/.agents/skills/uacms` | `.cursor/rules/uacms.mdc` | `~/.cursor`, `.cursor`, `CURSOR_AGENT`, `cursor` CLI |
| `codex` | OpenAI Codex | **Verified** | `.agents/skills/uacms` | `${CODEX_HOME:-~/.codex}/skills` or `~/.agents/skills/uacms` | `AGENTS.md` | `~/.codex`, `CODEX_HOME`, `codex` CLI |
| `gemini-cli` | Gemini CLI | **Verified** | `.agents/skills/uacms` | `~/.agents/skills/uacms` | `GEMINI.md` | `~/.gemini`, `GEMINI.md`, `gemini` CLI |
| `github-copilot` | GitHub Copilot | **Verified** | `.agents/skills/uacms` | `~/.agents/skills/uacms` | `.github/copilot-instructions.md` (delimited block) | `~/.copilot`, `.github/copilot-instructions.md`, `gh` CLI |
| `opencode` | OpenCode | **Verified** | `.agents/skills/uacms` | `~/.agents/skills/uacms` | `AGENTS.md` | `~/.config/opencode`, `opencode.json`, `opencode` CLI |
| `windsurf` | Windsurf | **Verified** | `.agents/skills/uacms` | `~/.agents/skills/uacms` | `.windsurf/rules/uacms.md` | `~/.codeium/windsurf`, `.windsurf`, `windsurf` CLI |
| `cline` | Cline | **Verified** | `.agents/skills/uacms` | `~/.agents/skills/uacms` | `.clinerules/uacms.md` | `~/.cline`, `.clinerules`, `cline` CLI |
| `roo` | Roo Code | **Verified** | `.agents/skills/uacms` | `~/.agents/skills/uacms` | `.roo/rules/uacms.md` | `~/.roo`, `.roorules` |
| `universal` | AgentSkills Standard | **Verified** | `.agents/skills/uacms` | `~/.agents/skills/uacms` | `AGENTS.md` | `~/.agents/skills`, `.agents/skills` |
| `continue` | Continue | *Experimental* | `.continue/skills/uacms` | `~/.continue/skills/uacms` | `.continue/rules/uacms.md` | `~/.continue`, `.continue`, `cn` CLI |
| `zed` | Zed AI | *Experimental* | `.agents/skills/uacms` | `~/.agents/skills/uacms` | `AGENTS.md` | `~/.config/zed`, `.zed`, `zed` CLI |

---

## Verified vs Experimental Support

- **Verified:** Directory structure, progressive-disclosure `SKILL.md` loading, companion adapter formatting, project + global scope resolution, idempotent re-install, and clean uninstall are verified against official agent specifications and automated sandbox tests (`npm run test:compat`).
- **Experimental:** Agent skill/rule ingestion is evolving upstream (e.g., Continue and Zed AI). UACMS installs standards-compliant AgentSkills files plus companion rule pointers and verifies filesystem safety in tests, but runtime behavior may vary by editor version.

---

## Shared Canonical Directory Deduplication

Multiple modern agents (`antigravity`, `cursor`, `codex`, `gemini-cli`, `github-copilot`, `opencode`, `windsurf`, `cline`, `roo`, `universal`) converge on the open **AgentSkills** canonical path (`.agents/skills/`). When you select several of these agents at once:
- UACMS installs `.agents/skills/uacms` **once** (no redundant copies).
- Agent-specific companion pointers (such as `.cursor/rules/uacms.mdc` or the delimited UACMS block inside `.github/copilot-instructions.md`) are still created cleanly for each selected agent.
- Existing user-authored rules in `.github/copilot-instructions.md` or other directories are **never overwritten**.
