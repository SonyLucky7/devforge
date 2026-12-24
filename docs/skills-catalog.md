# Skills Catalog

UACMS ships **32 modular engineering skills** (16 Core & Meta + 12 Domain + 4 Specialized `skills/<id>/SKILL.md` modules) backed by **19 deep on-demand reference guides**, synthesizing verified engineering disciplines across **52 audited open-source repositories**.

Run `node dist/installer/index.js list-skills` (or `npx universal-ai-coding list-skills` once published to npm) to inspect the live catalog from your terminal.

---

## Core Engineering, Meta-Skills, QA & Workflows (16)

| Module ID | Purpose | Primary Reference |
| :--- | :--- | :--- |
| `brain` | **20+ Yr Principal Engineer Orchestrator** — trade-off evaluation, 5-lens failure-mode stress test, 9-step thinking loop, specialist routing, least-code & surgical discipline, token/cost governance, final sign-off, and persistent project memory (`.uacms/memory.md`) | `skills/brain/references/decision-checklists.md` |
| `human-craft` | **Zero AI Tells** — 52 visual, copywriting, code, and documentation AI-tell detectors enforcing matte non-neon design, natural human prose, and idiomatic human code | `skills/human-craft/references/ai-tells-field-guide.md` |
| `visual-readability-qa` | **Visual Readability, Navbar & Full-Site Bug-Hunter QA** — crawls every tab & 3 viewports (`1440px`/`1024px`/`360px`) during development to detect text collisions, cell overflows, cluttered/monospace navbars, missing mobile menus, `<13px`/faint text, hands structured defect tickets to the developing agent, and re-audits to `0` defects | `skills/visual-readability-qa/references/visual-qa-gates.md` |
| `skill-authoring` | **Skill Authoring & Triggering Evals** — AgentSkills v1 frontmatter schemas, progressive-disclosure L0–L3 token caps, positive/negative trigger eval matrices, and security/licence hygiene | `skills/skill-authoring/references/skill-evals-and-spec.md` |
| `git-workflow` | **Git Lifecycle, Worktrees & Review Reception** — `git worktree` isolation, atomic commits, non-destructive history guards, PR hygiene, finishing branches, and rigorous code-review reception | `references/github-repositories/distilled-patterns.md` |
| `browser-testing` | **Browser Automation & Webapp QA** — Playwright/Cypress E2E flows, accessible role locators, deterministic waits, console/network/hydration error traps, DevTools inspection & CI traces | `references/framework-guides/testing-and-qa-matrix.md` |
| `subagent-orchestration` | **Subagent Orchestration & Handoffs** — parallel specialist dispatch, isolated worktrees, 5-field handoff briefs, closed dev-vs-QA/security review loops, and universal single-agent fallback | `core/multi-agent-orchestration.md` |
| `requirements-grilling` | **Requirements Grilling & Domain Modeling** — focused pre-code assumption grilling, ubiquitous domain entities & invariants, explicit state machines, and testable Given/When/Then acceptance contracts | `skills/brain/references/decision-checklists.md` |
| `product-engineering` | Discovery, MVP slicing, user journeys, onboarding, growth/SEO/positioning, instrumentation | `references/github-repositories/distilled-patterns.md` |
| `planning-and-requirements` | Spec-driven development, RFCs, acceptance criteria, milestone slicing, risk registers | `references/github-repositories/distilled-patterns.md` |
| `system-architecture` | Modular monoliths vs microservices, DDD, Clean/Hexagonal, ADRs, resilience, codebase graphs, architecture diagrams | `references/architecture-patterns/distributed-and-clean-architecture.md` |
| `security-engineering` | OWASP Top 10 & ASVS, threat modeling, SAST/Semgrep/CodeQL/variant analysis, supply-chain & AI prompt-injection defense, authorized artifact inspection | `references/security-standards/owasp-asvs-and-ai-security.md` |
| `testing-and-qa` | TDD, Vitest, Jest, Playwright, Cypress, Selenium, Appium, k6, Lighthouse, visual/a11y/mobile/game QA | `references/framework-guides/testing-and-qa-matrix.md` |
| `debugging-and-performance` | 4-phase root-cause debugging, incident triage, memory leaks, Core Web Vitals, bundle & SQL profiling | `references/technology-guides/databases-and-orms.md` |
| `context-engineering` | LLM next-token mechanics, tokenization, degradation, Headroom compression, Caveman concise mode, prompt caching, memory & compaction checkpoints | `references/token-and-model-guides/llm-internals-and-context-budgeting.md` |
| `code-review` | Two-stage staff diff review, least-code-that-works discipline, edge-case & security audit, receiving feedback rigorously | `references/github-repositories/distilled-patterns.md` |

---

## Domain Modules (12)

| Module ID | Coverage | Primary Reference |
| :--- | :--- | :--- |
| `editorial-web-craft` | Creative monochrome broadsheet web design (zero 3D, zero neon): numbered rails, typographic code-strip bars, Before/After proofs, escalation ladders, instant vanilla playgrounds | `skills/editorial-web-craft/references/creative-patterns.md` |
| `frontend-engineering` | HTML5, CSS3, JS/TS, React, Next.js, Vue, Nuxt, Angular, SvelteKit, Astro, Remix/React Router, Tailwind, shadcn/ui, SSR/SSG, PWAs | `references/technology-guides/web-frameworks.md` |
| `backend-engineering` | Node.js, NestJS, Express, Fastify, Hono, Cloudflare Workers, Python (FastAPI/Django/Flask), Go, Java/Spring Boot, PHP/Laravel, Rails, .NET, Rust | `references/technology-guides/backend-runtimes.md` |
| `fullstack-engineering` | End-to-end typed contracts, auth/sessions/RBAC, realtime (SSE/WebSockets), file uploads, caching, background jobs | `references/technology-guides/web-frameworks.md` |
| `ui-ux-engineering` | Intentional art direction, 3-layer design tokens, typography, color contrast, responsive layouts, motion, 2D/3D web, animated HTML slides, editorial SVG diagrams, anti-AI-slop audits | `references/github-repositories/distilled-patterns.md` |
| `api-integrations` | Contract-first REST/GraphQL/WebSockets/gRPC, OpenAPI, versioning, OAuth 2.0/OIDC/JWT, rate limiting, webhooks, Stripe payments | `references/technology-guides/backend-runtimes.md` |
| `database-engineering` | PostgreSQL, MySQL, SQLite, MongoDB, Redis, Supabase (RLS), Neon, Firebase/Firestore, DynamoDB, Prisma, Drizzle, indexing, migrations, PITR | `references/technology-guides/databases-and-orms.md` |
| `devops-and-cloud` | Git, Docker, Kubernetes, Terraform, GitHub Actions/GitLab CI, Linux, Nginx, AWS/Azure/GCP/Cloudflare/Vercel, OpenTelemetry observability | `references/deployment-guides/cloud-devops-and-scaling.md` |
| `deployment-and-scaling` | Zero-downtime rollouts, canary/blue-green deploys, expand-contract migrations, autoscaling, CDN, SLOs, disaster recovery | `references/deployment-guides/cloud-devops-and-scaling.md` |
| `documentation-engineering` | READMEs, ADRs, OpenAPI, DB docs, onboarding, runbooks, changelogs, editorial SVG diagrams, natural human writing (anti-AI prose) | `references/github-repositories/distilled-patterns.md` |
| `accessibility` | WCAG 2.1/2.2 AA, semantic HTML, ARIA, keyboard & focus trapping, color contrast, reduced motion, screen readers, 44px touch targets | `references/framework-guides/testing-and-qa-matrix.md` |
| `maintenance-and-modernization` | Legacy codebase graphs, characterization tests, strangler-fig migrations, safe dependency upgrades, tech debt paydown | `references/architecture-patterns/distributed-and-clean-architecture.md` |

---

## Specialized Modules (4 — Optional Heavyweight)

| Module ID | Coverage | Primary Reference |
| :--- | :--- | :--- |
| `mobile-engineering` | Android (Kotlin/Compose/Room/WorkManager), iOS (Swift/SwiftUI/UIKit/Core Data), Flutter/Dart, React Native/Expo (EAS), Ionic/Capacitor, push, deep links, IAP, store releases | `references/technology-guides/mobile-platforms.md` |
| `desktop-engineering` | Electron hardening, Tauri v2 capabilities, SwiftUI macOS, WinUI 3, Qt, IPC security, OS keychains, signing & auto-updates | `references/technology-guides/desktop-platforms.md` |
| `game-engineering` | 2D/3D game loops, physics, shaders, cameras, Unity, Unreal, Godot 4, Phaser, Three.js, Babylon.js, Bevy, Roblox Studio, multiplayer, economy, anti-cheat | `references/technology-guides/game-engines.md` |
| `ai-engineering` | Transformers, tokenization, embeddings, RAG, vector DBs, AI agents, tool calling, MCP servers/clients, structured outputs, streaming, multimodal, evals, safety, cost | `references/token-and-model-guides/llm-internals-and-context-budgeting.md` |

---

## Ecosystem Superpower Mapping

For a complete mapping of all 52 audited GitHub repositories (Ponytail, Superpowers, Spec-Kit, UI/UX Pro Max, Impeccable, Taste, Hallmark, shadcn/ui, Caveman, Headroom, Claude-Mem, Graphify, Understand-Anything, Archify, Diagram-Design, Frontend-Slides, Hyperframes, Humanizer, Agency-Agents, MarketingSkills, Cloudflare Security Audit, GameDev pack, Supabase, Cloudflare, Prisma, MongoDB, Neon, Firebase, Stripe, Expo, Authorized REA, etc.) to UACMS playbooks, see [`references/github-repositories/ecosystem-capabilities-index.md`](../references/github-repositories/ecosystem-capabilities-index.md).
