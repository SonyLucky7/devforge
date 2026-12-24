---
name: uacms
description: Use when planning, architecting, designing, building, auditing, debugging, testing, optimizing, documenting, modernizing, or deploying software across web, mobile, desktop, games, backend, APIs, databases, AI/RAG/MCP, security, DevOps, accessibility, or long-context engineering sessions.
license: MIT
compatibility: AgentSkills v1 (Claude Code, Google Antigravity, Cursor, OpenAI Codex, Gemini CLI, GitHub Copilot, OpenCode, Windsurf, Cline, Roo Code, Continue, Zed)
metadata:
  version: "1.0.0"
  shortName: "UACMS"
  repository: "https://github.com/SonyLucky7/devforge"
  modules: "32"
---

# Universal AI Coding Master Skill (UACMS)

**One installation. One master skill. Complete engineering knowledge. Intelligent routing. Modular expertise. Multiple AI agents.**

UACMS is a self-contained, text-first engineering system with zero external runtime dependencies. It operates strictly through **progressive disclosure** — never load all modules at once.

---

## Activation Protocol (Follow in Order)

0. **Think with `brain` first** (`skills/brain/SKILL.md`): operate as a calm 20+ year principal engineer — check project memory (`.uacms/memory.md`), evaluate trade-offs & failure modes, and never jump straight to code.
1. **Classify the task** using [core/task-classifier.md](core/task-classifier.md) (Tier 1 Trivial through Tier 5 Full Lifecycle / Incident).
2. **Route to the minimal module set** using [core/master-router.md](core/master-router.md) and load **only** the required `skills/<module>/SKILL.md` files (typically 1–4 for focused tasks; phased loading for full-lifecycle builds).
3. **Apply core engineering discipline** from [core/engineering-principles.md](core/engineering-principles.md) and the 8-phase lifecycle in [core/workflow-engine.md](core/workflow-engine.md).
4. **Load deep L3 guides on demand** from `references/` only when technology-specific details are needed ([core/skill-loader.md](core/skill-loader.md)).
5. **Protect context budget** using [core/context-manager.md](core/context-manager.md) (compress tool noise, checkpoint long sessions, optional ultra-concise output mode).
6. **Delegate when supported** using [core/multi-agent-orchestration.md](core/multi-agent-orchestration.md); fall back cleanly to single-agent phased execution everywhere else.
7. **Apply Human Craft & verify with real evidence** before claiming success using `skills/human-craft/SKILL.md` (zero AI/neon colors, zero AI buzzwords, zero robotic code) and [core/verification-engine.md](core/verification-engine.md).

---

## Core Engine Files

| File | Responsibility |
| :--- | :--- |
| `core/master-router.md` | Domain routing matrix, bundles, load budgets |
| `core/task-classifier.md` | Complexity tiering (T1 Trivial to T5 Incident) |
| `core/skill-loader.md` | Progressive disclosure (`L0` -> `L1` -> `L2` -> `L3`) |
| `core/context-manager.md` | Token budgets, log compression, checkpoints, recovery |
| `core/workflow-engine.md` | 8-phase lifecycle (Understand through Ship) |
| `core/verification-engine.md` | Mandatory test, typecheck, build & security proof |
| `core/engineering-principles.md` | Surgical diffs, least-code, zero placeholders |
| `core/multi-agent-orchestration.md` | 10 specialist roles, handoffs & single-agent fallback |

---

## Modular Domain Catalog (Load On Demand Only)

### Core Discipline Modules (16)
- `skills/brain/SKILL.md` — 20+ Yr Principal Engineer orchestrator, trade-offs, failure modes, `.uacms/memory.md`
- `skills/human-craft/SKILL.md` — Zero AI tells (52 visual, prose, code & doc checks; no AI/neon colors)
- `skills/visual-readability-qa/SKILL.md` — Full-site UI bug-hunter loop (collisions, overflows, navbars, fonts, contrast, deploy QA)
- `skills/skill-authoring/SKILL.md` — AgentSkills v1 authoring, token caps, positive/negative triggering evals
- `skills/git-workflow/SKILL.md` — Git worktrees, atomic commits, PR flow, technical review reception
- `skills/browser-testing/SKILL.md` — Playwright/Cypress E2E, role locators, console/network/hydration traps
- `skills/subagent-orchestration/SKILL.md` — Parallel dispatch, worktree isolation, compact handoff briefs
- `skills/requirements-grilling/SKILL.md` — Assumption grilling, domain invariants, state machines, contracts
- `skills/product-engineering/SKILL.md` — Discovery, MVP slicing, journeys, growth, KPIs
- `skills/planning-and-requirements/SKILL.md` — Spec-driven RFCs, acceptance criteria, milestones
- `skills/system-architecture/SKILL.md` — ADRs, DDD, Clean/Hexagonal, resilience, codebase graphs
- `skills/security-engineering/SKILL.md` — OWASP/ASVS, threat modeling, SAST/variant analysis, AI defense
- `skills/testing-and-qa/SKILL.md` — TDD, unit/integration/E2E/API/visual/load/mobile/game QA
- `skills/debugging-and-performance/SKILL.md` — Root-cause debugging, incidents, memory leaks, CWV, SQL tuning
- `skills/context-engineering/SKILL.md` — Tokenization, compression, caching, memory, compaction handoffs
- `skills/code-review/SKILL.md` — Two-stage diff review, least-code discipline, edge cases

### Domain Modules (12)
- `skills/editorial-web-craft/SKILL.md` — Zero-3D, zero-neon monochrome broadsheet web design
- `skills/frontend-engineering/SKILL.md` — React, Next.js, Vue, Nuxt, Angular, SvelteKit, Astro, Remix, Tailwind, shadcn/ui, PWAs
- `skills/backend-engineering/SKILL.md` — Node/NestJS/Fastify, Workers, FastAPI/Django, Go, Spring, Laravel, Rails, .NET, Rust
- `skills/fullstack-engineering/SKILL.md` — Typed contracts, auth/RBAC, sessions, realtime, queues, uploads, caching
- `skills/ui-ux-engineering/SKILL.md` — 18 styles, 24 non-neon palettes, 16 font pairings, tokens, slides, diagrams
- `skills/api-integrations/SKILL.md` — REST/GraphQL/gRPC/WS, OpenAPI, OAuth2/JWT, Stripe webhooks
- `skills/database-engineering/SKILL.md` — Postgres, Supabase RLS, Neon, MySQL, SQLite, MongoDB, Redis, Firebase, Prisma, Drizzle
- `skills/devops-and-cloud/SKILL.md` — Docker, K8s, Terraform, CI/CD, Nginx, AWS/Azure/GCP/Cloudflare/Vercel, OTel
- `skills/deployment-and-scaling/SKILL.md` — Zero-downtime canary/blue-green deploys, migrations, autoscaling, DR
- `skills/documentation-engineering/SKILL.md` — READMEs, ADRs, OpenAPI, runbooks, changelogs, SVG diagrams, human prose
- `skills/accessibility/SKILL.md` — WCAG 2.1/2.2 AA, semantic HTML, ARIA, keyboard/focus, contrast, reduced motion
- `skills/maintenance-and-modernization/SKILL.md` — Legacy graphs, characterization tests, strangler-fig migrations, upgrades

### Specialized Modules (4 — Optional Heavyweight)
- `skills/mobile-engineering/SKILL.md` — Android (Kotlin/Compose), iOS (Swift/SwiftUI), Flutter, Expo, Capacitor
- `skills/desktop-engineering/SKILL.md` — Electron hardening, Tauri v2, native desktop, IPC security, signing
- `skills/game-engineering/SKILL.md` — 2D/3D loops, physics, shaders, 12 engines (Unity/Unreal/Godot/Phaser/Three/Bevy/Roblox), anti-cheat
- `skills/ai-engineering/SKILL.md` — Transformers, RAG, vectors, agents, MCP, structured outputs, evals, cost

---

## Non-Negotiable Rules

- **Verify first:** Run real commands and inspect exit codes before claiming completion.
- **Security mandatory:** Never leak secrets, never run uninspected scripts, validate every untrusted input.
- **Zero placeholders:** No `TODO` stubs or fake mock data in shipped paths.
- **Verify volatile facts:** Check live docs/manifests for model IDs, APIs, prices, and versions.
