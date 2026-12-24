# Architecture Guide

UACMS is designed as a **layered, self-contained, progressive-disclosure engineering operating system** for AI coding agents.

---

## 1. System Topology

```mermaid
flowchart TD
    CLI["CLI Installer (installer/*.ts)"] --> REG["Agent Capability Registry (agents/agent-registry.json)"]
    CLI --> SEC["Security & Checksum Gate (installer/security.ts)"]
    CLI --> ADP["Agent Adapters (agents/adapters/)"]
    CLI --> BAK["Atomic Backup & Manifest (installer/backup.ts)"]

    SKILL["Root SKILL.md (L0/L1 Entry)"] --> CORE["Core Engine (core/*.md)"]
    CORE --> ROUTER["Master Router & Task Classifier"]
    ROUTER --> MODS["23 Modular Skills (skills/*/SKILL.md)"]
    MODS --> REFS["13 Deep Reference Guides (references/*)"]
```

---

## 2. Four-Level Progressive Disclosure

Instead of injecting a massive monolithic prompt into every chat turn, UACMS splits knowledge into four strict tiers:

| Level | Files | Typical Budget | Loaded When |
| :--- | :--- | :---: | :--- |
| **L0** | `SKILL.md` YAML frontmatter (`name`, `description`) | ~80 tokens | Always indexed by host agent |
| **L1** | Root `SKILL.md` + `core/master-router.md` + `core/task-classifier.md` | ~1,100 tokens | On UACMS activation |
| **L2** | Only the 1–4 matched `skills/<module>/SKILL.md` files | ~700–950 tokens each | When routed for current task/phase |
| **L3** | Only the relevant section of `references/<category>/<guide>.md` | On demand | Only for specific frameworks, engines, DBs, or standards |

For T4 full-lifecycle projects (e.g., an e-commerce platform or SaaS build), the router breaks execution into **three phases** so concurrent active domain modules never exceed 4.

---

## 3. Core Engine Subsystems (`core/`)

1. **`master-router.md`** — Domain classification matrix and multi-domain blueprints.
2. **`task-classifier.md`** — 5 complexity tiers (`T1` Trivial -> `T5` Incident/Security) governing workflow depth and delegation.
3. **`skill-loader.md`** — Strict deduplication and on-demand loading rules.
4. **`context-manager.md`** — Token budgeting, Headroom-style tool-output compression, Caveman optional concise mode, and compaction recovery checkpoints.
5. **`workflow-engine.md`** — 8-phase engineering lifecycle (`Understand -> Research -> Plan -> Design -> Build -> Verify -> Review -> Ship`).
6. **`verification-engine.md`** — Mandatory fresh-evidence verification gates before any completion claim.
7. **`engineering-principles.md`** — Least-code-that-works discipline, surgical diffs, assumption surfacing, security-first defaults.
8. **`multi-agent-orchestration.md`** — 10 specialist personas, disjoint file ownership contracts, and universal single-agent fallback.

---

## 4. Self-Contained Storage Model

Every installed UACMS skill directory is **100% self-contained**:
- Contains root `SKILL.md`, `core/`, the user's selected `skills/`, required `references/`, and license/attribution notices.
- Zero runtime network fetches and zero dependency on external third-party GitHub repositories.
- Shared canonical targets (e.g., Cursor + Codex + Gemini CLI all sharing `.agents/skills/uacms` at project scope) are automatically deduplicated so disk writes stay clean and atomic.
- All managed files and delimited Markdown blocks are recorded with SHA-256 hashes in `uacms-manifest.json` to enable safe updates, local-edit detection, rollback, and zero-collateral uninstalls.
