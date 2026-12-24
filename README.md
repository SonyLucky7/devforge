# Universal AI Coding Master Skill (UACMS)

**One installation. One master skill. Complete engineering knowledge. Intelligent routing. Modular expertise. Multiple AI agents.**

Repository: **https://github.com/SonyLucky7/devforge**  
Package: `universal-ai-coding` (`uacms`) • Licence: **MIT** • Node.js `>=20`

---

## What UACMS Is (and Why It Exists)

Modern developers juggle dozens of fragmented AI coding skill repositories across different AI coding agents—hitting broken Python/shell scripts, conflicting instructions, context-window bloat, duplicate skills, and unverified third-party code.

**UACMS solves this in one place:**
- **100% Self-Contained Repository:** Synthesizes verified engineering practices audited across **52 open-source repositories** (14,500+ upstream skill files surveyed) into **1 Master Router + 8 Core Engines + 23 Modular Domain Skills + 13 On-Demand Guides** stored directly in this repository—zero runtime dependency on external third-party providers.
- **One Interactive Terminal Command:** Automatically detects installed AI coding agents on your machine, lets you select target agents and pick exact skills right in your terminal, previews every path and security check, and installs atomically with backups.
- **Universal Cross-Agent Portability:** Every UACMS skill is inert, pure Markdown compliant with the **AgentSkills v1** specification—working identically across **14 AI coding agents** without plugin or script breakage.
- **Token-Efficient Progressive Disclosure:** Loads only the 1–4 domain modules needed for each task, reducing skill context overhead by **75–95%** compared to monolithic instruction dumps.
- **Security & Licence First:** Zero bundled third-party executable scripts, path-traversal and symlink-escape protection, SHA-256 artifact checksums, prompt-injection scanning, zero hidden telemetry, and full SPDX license auditing (`0` npm advisories).

---

## Quick Start

### Interactive Installation (Recommended)

Run directly from npm (once published) or from this repository:

```bash
npx universal-ai-coding install
```

Or install directly from GitHub / local checkout:

```bash
git clone https://github.com/SonyLucky7/devforge.git
cd devforge
npm install
npm run build
node dist/installer/index.js install
```

The interactive 7-step terminal wizard will:
1. Display the UACMS welcome banner.
2. **Automatically detect** installed AI coding agents on your system.
3. Let you confirm detected agents, multi-select from all 14 supported agents, or install locally.
4. Let you choose **Current Project**, **Global (User)**, or **Custom Directory** scope.
5. Let you install **all 23 skills**, pick a **curated preset**, or **select individual skills** right in the terminal.
6. Show a full pre-flight review (paths, disk estimate, zero external downloads, security status) and ask for explicit confirmation.
7. Install atomically with safety backups and display exact invocation, update, and uninstall commands.

### Non-Interactive / CI Installation

```bash
# Install all 23 skills for all auto-detected agents in the current project
npx universal-ai-coding install --all-detected --scope project --yes

# Install specific agents and a curated preset
npx universal-ai-coding install --agents claude-code,antigravity,cursor --preset fullstack-web --scope project --yes

# Install specific individual skills globally
npx universal-ai-coding install --agents claude-code,antigravity --modules frontend-engineering,backend-engineering,security-engineering --scope global --yes

# Preview without modifying any files
npx universal-ai-coding install --all-detected --dry-run --yes
```

---

## CLI Commands

| Command | Description |
| :--- | :--- |
| `universal-ai-coding install` | Interactive 7-step installer (or non-interactive with flags) |
| `universal-ai-coding status` | Show auto-detected agents and current UACMS installation integrity |
| `universal-ai-coding route "<task>"` | Run the intelligent skill router on any task (add `--json` for machine output) |
| `universal-ai-coding list-agents` | Display all 14 supported AI coding agents, compatibility tiers, and detection status |
| `universal-ai-coding list-skills` | List all 23 bundled engineering skills with tier and token estimates |
| `universal-ai-coding audit` | Run built-in security scanner and SHA-256 `checksums.json` verification |
| `universal-ai-coding update` | Inspect local edits (`--check`), apply updates (`--force`), or `--rollback <backupDir>` |
| `universal-ai-coding uninstall` | Cleanly remove ONLY UACMS-managed files & blocks while preserving all user files |

*(Shorthand alias: `uacms` works identically to `universal-ai-coding`.)*

---

## Supported AI Coding Agents (14 Environments)

| Agent | Compatibility | Project Skills Path | Global Skills Path |
| :--- | :---: | :--- | :--- |
| **Claude Code** | Verified | `.claude/skills/uacms` | `~/.claude/skills/uacms` |
| **Google Antigravity** | Verified | `.agents/skills/uacms` | `~/.gemini/config/skills/uacms` |
| **Antigravity CLI (`agy`)** | Verified | `.agents/skills/uacms` | `~/.agents/skills/uacms` |
| **Cursor** | Verified | `.agents/skills/uacms` + `.cursor/rules/uacms.mdc` | `~/.agents/skills/uacms` |
| **OpenAI Codex** | Verified | `.agents/skills/uacms` | `~/.agents/skills/uacms` |
| **Gemini CLI** | Verified | `.agents/skills/uacms` | `~/.agents/skills/uacms` |
| **GitHub Copilot** | Verified | `.agents/skills/uacms` + managed block | `~/.agents/skills/uacms` |
| **OpenCode** | Verified | `.agents/skills/uacms` | `~/.agents/skills/uacms` |
| **Windsurf** | Verified | `.agents/skills/uacms` + `.windsurf/rules/uacms.md` | `~/.agents/skills/uacms` |
| **Cline** | Verified | `.agents/skills/uacms` + `.clinerules/uacms.md` | `~/.agents/skills/uacms` |
| **Roo Code** | Verified | `.agents/skills/uacms` + `.roo/rules/uacms.md` | `~/.agents/skills/uacms` |
| **Universal AgentSkills** | Verified | `.agents/skills/uacms` | `~/.agents/skills/uacms` |
| **Continue** | Experimental | `.continue/skills/uacms` + `.continue/rules/uacms.md` | `~/.continue/skills/uacms` |
| **Zed AI** | Experimental | `.agents/skills/uacms` | `~/.agents/skills/uacms` |

See [docs/supported-agents.md](docs/supported-agents.md) for detection signals, legacy paths, and uninstall rules.

---

## Complete 23-Module Engineering Skill Library

- **Core Disciplines (8):** `product-engineering`, `planning-and-requirements`, `system-architecture`, `security-engineering`, `testing-and-qa`, `debugging-and-performance`, `context-engineering`, `code-review`
- **Engineering Domains (11):** `frontend-engineering`, `backend-engineering`, `fullstack-engineering`, `ui-ux-engineering`, `api-integrations`, `database-engineering`, `devops-and-cloud`, `deployment-and-scaling`, `documentation-engineering`, `accessibility`, `maintenance-and-modernization`
- **Specialized Domains (4):** `mobile-engineering`, `desktop-engineering`, `game-engineering`, `ai-engineering`

Full index & capability mapping across all 52 audited repositories: [docs/skills-catalog.md](docs/skills-catalog.md) and [references/github-repositories/ecosystem-capabilities-index.md](references/github-repositories/ecosystem-capabilities-index.md).

---

## Architecture Overview

```mermaid
flowchart LR
    U["Developer Task"] --> L0["L0: SKILL.md Frontmatter (~80 tok)"]
    L0 --> L1["L1: Master Router + Classifier (~1,100 tok)"]
    L1 --> L2["L2: 1-4 Routed Domain Skills (~700-950 tok each)"]
    L2 --> L3["L3: Specific Section of references/ Guide (On Demand)"]
    L1 --> V["Verification Engine + Security Gates"]
```

---

## Verification & Development

```bash
npm run verify
```

Runs the complete verification gate:
1. `npm run typecheck` (`tsc --noEmit`)
2. `npm run build` (`tsc -p tsconfig.json`)
3. `npm run validate:skills` (AgentSkills v1 frontmatter, token budgets, catalog parity, reference integrity)
4. `npm run audit:security` (zero scripts in skill payload, prompt-injection/secret/SSRF checks, governance docs)
5. `npm test` (9 Vitest suites — 36 tests including all 15 automated evaluation scenarios)
6. `npm run test:compat` (end-to-end sandbox install/idempotency/global/uninstall verification across all 14 agents)

---

## Documentation & Governance

- [Installation Guide](docs/installation.md) • [Architecture](docs/architecture.md) • [Supported Agents](docs/supported-agents.md) • [Skills Catalog](docs/skills-catalog.md)
- [Token Optimization](docs/token-optimization.md) • [Security Architecture](docs/security.md) • [Licence Compliance](docs/licence-compliance.md)
- [Updating & Rollback](docs/updating.md) • [Uninstalling](docs/uninstall.md) • [Troubleshooting](docs/troubleshooting.md) • [Contributing & Custom Adapters](docs/contributing.md)
- Audit Reports: [REPOSITORY_CATALOG.md](REPOSITORY_CATALOG.md) • [LICENCE_AUDIT.md](LICENCE_AUDIT.md) • [SECURITY_AUDIT.md](SECURITY_AUDIT.md) • [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) • [ATTRIBUTION.md](ATTRIBUTION.md)
