# UACMS Master Skill Router

## Purpose

Route any software engineering request to the **minimum complete set** of domain skill modules (`skills/<id>/SKILL.md`) and deep guides (`references/...`) without flooding the context window.

---

## Routing Algorithm

1. **Detect task intent & artifacts** from the user prompt and repository files (`package.json`, `Cargo.toml`, `go.mod`, `pyproject.toml`, `pubspec.yaml`, `ProjectSettings/`, `project.godot`, `Dockerfile`, `terraform/`, etc.).
2. **Assign a complexity tier** (`core/task-classifier.md`):
   - **Tier 1 (Trivial):** 0–1 module (core engineering principles only).
   - **Tier 2 (Focused Single-Domain):** 1–2 modules + 0–1 reference guide.
   - **Tier 3 (Multi-Domain Feature):** 2–4 modules + 1–2 reference guides.
   - **Tier 4 (Full Lifecycle / Greenfield System):** Phased loading (load 2–3 modules per phase; release completed phase references before loading next phase).
   - **Tier 5 (Production Incident / Security Vulnerability):** Immediate security + debugging + affected runtime + testing modules.
3. **Never exceed 5 simultaneously active domain modules in context.** For 6+ domain projects, load modules per lifecycle phase.

---

## Domain Routing Matrix

| User Signal / Domain | Primary Modules | Companion Modules (When Relevant) | Deep Reference (`references/`) |
| :--- | :--- | :--- | :--- |
| Website / SPA / SSR / Next.js / React / Vue / Svelte / Astro | `frontend-engineering`, `ui-ux-engineering` | `accessibility`, `testing-and-qa` | `technology-guides/web-frameworks.md` |
| REST / GraphQL / gRPC / NestJS / FastAPI / Go / Spring / Rust API | `backend-engineering`, `api-integrations` | `database-engineering`, `security-engineering`, `testing-and-qa` | `technology-guides/backend-runtimes.md` |
| Full-stack SaaS / E-Commerce / Web App | `product-engineering`, `planning-and-requirements`, `fullstack-engineering`, `ui-ux-engineering` | `frontend-engineering`, `backend-engineering`, `database-engineering`, `api-integrations`, `security-engineering`, `testing-and-qa`, `deployment-and-scaling` | Phased across `web-frameworks.md`, `backend-runtimes.md`, `databases-and-orms.md` |
| Design system / Redesign / Landing page / UX audit / Slides | `ui-ux-engineering`, `accessibility` | `frontend-engineering` | `github-repositories/distilled-patterns.md` |
| Android / iOS / Flutter / React Native / Expo app | `mobile-engineering` | `ui-ux-engineering`, `api-integrations`, `testing-and-qa`, `security-engineering` | `technology-guides/mobile-platforms.md` |
| Desktop app (Electron / Tauri / native) | `desktop-engineering` | `frontend-engineering`, `security-engineering`, `testing-and-qa` | `technology-guides/desktop-platforms.md` |
| 2D / 3D / Mobile / Multiplayer Game (Unity / Unreal / Godot / Phaser / Three.js / Bevy / Roblox) | `game-engineering` | `mobile-engineering` (if mobile), `testing-and-qa`, `deployment-and-scaling` | `technology-guides/game-engines.md` |
| Database schema / Migrations / Slow SQL / Postgres / Mongo / Redis / Prisma / Drizzle / Supabase / Neon / Firebase | `database-engineering` | `debugging-and-performance`, `backend-engineering`, `security-engineering` | `technology-guides/databases-and-orms.md` |
| AI Assistant / RAG / Agents / MCP Server / Evals / Multimodal | `ai-engineering`, `context-engineering` | `backend-engineering`, `database-engineering`, `security-engineering`, `testing-and-qa` | `token-and-model-guides/llm-internals-and-context-budgeting.md` |
| Security audit / Vulnerability fix / Threat model / Hardening / Authorized binary inspection | `security-engineering` | `backend-engineering`, `api-integrations`, `code-review`, `testing-and-qa` | `security-standards/owasp-asvs-and-ai-security.md` |
| Production crash / Bug / Memory leak / Latency / Slow query | `debugging-and-performance` | Affected domain (`backend-engineering`, `database-engineering`, `frontend-engineering`), `testing-and-qa` | Matching domain guide |
| Docker / Kubernetes / Terraform / CI/CD / Cloud / Observability | `devops-and-cloud`, `deployment-and-scaling` | `security-engineering` | `deployment-guides/cloud-devops-and-scaling.md` |
| Long-context session / Compaction / Token cost / Agent memory | `context-engineering` | `ai-engineering`, `system-architecture` | `token-and-model-guides/llm-internals-and-context-budgeting.md` |
| Architecture design / Diagrams / Codebase graph / Refactoring / Legacy migration | `system-architecture`, `maintenance-and-modernization` | `code-review`, `documentation-engineering`, `testing-and-qa` | `architecture-patterns/distributed-and-clean-architecture.md` |
| Docs / README / OpenAPI / Runbooks / Changelogs / Diagrams / Humanized copy | `documentation-engineering` | `system-architecture`, `ui-ux-engineering` | `github-repositories/distilled-patterns.md` |
| PR review / Simplification / Tech debt | `code-review` | `security-engineering`, `maintenance-and-modernization` | `github-repositories/distilled-patterns.md` |
| WCAG / Screen reader / Keyboard / Focus / Responsive a11y | `accessibility`, `ui-ux-engineering` | `frontend-engineering`, `testing-and-qa` | `framework-guides/testing-and-qa-matrix.md` |

---

## Multi-Domain Composition Blueprints

### Blueprint 1: E-Commerce Platform
- **Phase A (Discover & Plan):** `product-engineering`, `planning-and-requirements`, `system-architecture`
- **Phase B (Design & Build):** `ui-ux-engineering`, `frontend-engineering`, `backend-engineering`, `database-engineering`, `api-integrations` (Stripe/webhooks)
- **Phase C (Harden & Ship):** `security-engineering`, `accessibility`, `testing-and-qa`, `deployment-and-scaling`

### Blueprint 2: 3D Mobile Game
- **Phase A (Design):** `game-engineering`, `mobile-engineering`
- **Phase B (Build & Optimize):** `game-engineering` (engine guide + 3D/shaders/physics), `debugging-and-performance` (frame budgets, draw calls, memory)
- **Phase C (Monetize, Test & Release):** `api-integrations` (IAP/ads/leaderboards), `security-engineering` (anti-cheat), `testing-and-qa`, `deployment-and-scaling`

### Blueprint 3: Production AI Assistant (RAG + MCP)
- **Phase A (Architecture):** `ai-engineering`, `context-engineering`, `system-architecture`
- **Phase B (Build):** `backend-engineering`, `database-engineering` (vector + relational), `ai-engineering` (MCP/tool schemas/streaming)
- **Phase C (Eval & Harden):** `security-engineering` (prompt injection & tool authorization), `testing-and-qa` (eval harness), `devops-and-cloud` (AI observability & cost alerts)

### Blueprint 4: Production API Vulnerability Remediation
- **Immediate Load:** `security-engineering`, `backend-engineering`, `api-integrations`, `testing-and-qa`, `code-review`
- **Execution:** Reproduce with failing security test -> patch root cause + defense-in-depth -> audit sibling endpoints (variant analysis) -> verify regression suite + secrets check.
