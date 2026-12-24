---
name: uacms
description: Use when planning, architecting, designing, building, auditing, debugging, testing, optimizing, documenting, modernizing, or deploying software across web, mobile, desktop, games, backend, APIs, databases, AI/RAG/MCP, security, DevOps, accessibility, or long-context engineering sessions.
license: MIT
compatibility: AgentSkills v1 (Claude Code, Google Antigravity, Cursor, OpenAI Codex, Gemini CLI, GitHub Copilot, OpenCode, Windsurf, Cline, Roo Code, Continue, Zed)
metadata:
  version: "1.0.0"
  shortName: "UACMS"
  repository: "https://github.com/SonyLucky7/devforge"
  modules: "24"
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
7. **Verify with real evidence** before claiming success using [core/verification-engine.md](core/verification-engine.md).

---

## Core Engine Files

| File | Responsibility |
| :--- | :--- |
| `core/master-router.md` | Domain routing matrix, multi-domain bundles, and load budgets |
| `core/task-classifier.md` | Complexity tiering (Trivial, Focused, Multi-Domain, Full Lifecycle, Incident) |
| `core/skill-loader.md` | 4-level progressive disclosure (`L0` -> `L1` -> `L2` -> `L3`) |
| `core/context-manager.md` | Token budgeting, tool-output compression, checkpointing, compaction recovery |
| `core/workflow-engine.md` | 8-phase lifecycle: Understand, Research, Plan, Design, Build, Verify, Review, Ship |
| `core/verification-engine.md` | Mandatory test, typecheck, build, and security evidence gates |
| `core/engineering-principles.md` | Surgical diffs, surface assumptions, least-code-that-works, zero placeholders |
| `core/multi-agent-orchestration.md` | 10 specialist personas, boundaries, handoffs, and universal single-agent fallback |

---

## Modular Domain Catalog (Load On Demand Only)

### Core Discipline Modules
- `skills/brain/SKILL.md` — **20+ Yr Principal Engineer Orchestrator** (trade-offs, failure modes, routing oversight, money/token rule, persistent project memory)
- `skills/product-engineering/SKILL.md` — Product discovery, scoping, user journeys, growth, KPIs
- `skills/planning-and-requirements/SKILL.md` — Spec-driven development, RFCs, acceptance criteria, milestones
- `skills/system-architecture/SKILL.md` — System design, ADRs, DDD, Clean/Hexagonal, distributed resilience, codebase graphs, architecture diagrams
- `skills/security-engineering/SKILL.md` — OWASP Top 10 & ASVS, threat modeling, SAST/CodeQL/variant analysis, supply-chain & AI prompt-injection defense
- `skills/testing-and-qa/SKILL.md` — TDD, unit/integration/E2E/API/browser/visual/load/mobile/game testing
- `skills/debugging-and-performance/SKILL.md` — Root-cause debugging, incident triage, profiling, memory leaks, Core Web Vitals, query tuning
- `skills/context-engineering/SKILL.md` — LLM mechanics, tokenization, degradation, compression, caching, memory, handoffs
- `skills/code-review/SKILL.md` — Diff review, least-code discipline, security & edge-case checks, PR quality

### Domain Modules
- `skills/frontend-engineering/SKILL.md` — React, Next.js, Vue, Nuxt, Angular, SvelteKit, Astro, Remix, Tailwind, shadcn/ui, SSR/SSG, PWAs
- `skills/backend-engineering/SKILL.md` — Node/NestJS/Express/Fastify, Python/FastAPI/Django/Flask, Go, Java/Spring Boot, Laravel, Rails, .NET, Rust
- `skills/fullstack-engineering/SKILL.md` — End-to-end integration, auth/RBAC, sessions, realtime, queues, uploads, caching
- `skills/ui-ux-engineering/SKILL.md` — Intentional visual direction, design tokens, typography, motion, 2D/3D, slides, editorial diagrams, anti-AI-slop craft
- `skills/api-integrations/SKILL.md` — Contract-first REST/GraphQL/WebSockets/gRPC, OpenAPI, OAuth2/OIDC/JWT, Stripe/payments, webhooks
- `skills/database-engineering/SKILL.md` — PostgreSQL, MySQL, SQLite, MongoDB, Redis, Supabase, Neon, Firebase, DynamoDB, Prisma, Drizzle
- `skills/devops-and-cloud/SKILL.md` — Git, Docker, Kubernetes, Terraform, CI/CD, Nginx, AWS/Azure/GCP/Cloudflare/Vercel, observability
- `skills/deployment-and-scaling/SKILL.md` — Zero-downtime rollouts, canary/blue-green, migrations, autoscaling, CDN, SLOs, DR
- `skills/documentation-engineering/SKILL.md` — READMEs, ADRs, OpenAPI, runbooks, changelogs, editorial SVG diagrams, natural human writing
- `skills/accessibility/SKILL.md` — WCAG 2.1/2.2 AA, semantic HTML, ARIA, keyboard/focus, contrast, reduced motion, a11y audits
- `skills/maintenance-and-modernization/SKILL.md` — Safe refactoring, strangler-fig migrations, dependency upgrades, tech debt paydown

### Specialized Modules (Optional Heavyweight)
- `skills/mobile-engineering/SKILL.md` — Android (Kotlin/Compose), iOS (Swift/SwiftUI), Flutter, React Native/Expo, Capacitor, store releases
- `skills/desktop-engineering/SKILL.md` — Electron, Tauri, native desktop, IPC security, signing, auto-updates
- `skills/game-engineering/SKILL.md` — 2D/3D loops, physics, shaders, Unity, Unreal, Godot, Phaser, Three.js, Babylon.js, Bevy, Roblox, multiplayer, anti-cheat
- `skills/ai-engineering/SKILL.md` — Transformers, RAG, vectors, agents, tool calling, MCP, structured outputs, evals, multimodal, safety, cost

---

## Non-Negotiable Rules

- **Verify before claiming completion** — run real commands and inspect actual output.
- **Security is mandatory** — never expose secrets, never execute uninspected third-party scripts, always validate untrusted input at system boundaries.
- **No placeholders** — never substitute real implementation with `TODO` stubs or fake mock data in production paths.
- **Never invent volatile facts** — verify current model IDs, API parameters, pricing, and library versions against official docs or installed manifests.
