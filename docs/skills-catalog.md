# Skills Catalog

UACMS ships **26 modular engineering skills** (`brain` + `human-craft` + `editorial-web-craft` + 23 domain `skills/<id>/SKILL.md` modules) backed by **17 deep on-demand reference guides**, synthesizing verified engineering disciplines across **52 audited open-source repositories**.

Run `npx universal-ai-coding list-skills` at any time to inspect the live catalog from your terminal.

---

## Core Engineering Modules, Brain & Human Craft (10)

| Module ID | Purpose | Primary Reference |
| :--- | :--- | :--- |
| `brain` | **20+ Yr Principal Engineer Orchestrator** — trade-off evaluation, 5-lens failure-mode stress test, 9-step thinking loop, specialist routing, least-code & surgical discipline, token/cost governance, final sign-off, and persistent project memory (`.uacms/memory.md`) | `skills/brain/references/decision-checklists.md` |
| `human-craft` | **Zero AI Tells** — 52 visual, copywriting, code, and documentation AI-tell detectors enforcing matte non-neon design, natural human prose, and idiomatic human code | `skills/human-craft/references/ai-tells-field-guide.md` |
| `product-engineering` | Discovery, MVP slicing, user journeys, onboarding, growth/SEO/positioning, instrumentation | `references/github-repositories/distilled-patterns.md` |
| `planning-and-requirements` | Spec-driven development, RFCs, acceptance criteria, milestone slicing, risk registers | `references/github-repositories/distilled-patterns.md` |
| `system-architecture` | Modular monoliths vs microservices, DDD, Clean/Hexagonal, ADRs, resilience, codebase graphs, architecture diagrams | `references/architecture-patterns/distributed-and-clean-architecture.md` |
| `security-engineering` | OWASP Top 10 & ASVS, threat modeling, SAST/Semgrep/CodeQL/variant analysis, supply-chain & AI prompt-injection defense, authorized artifact inspection | `references/security-standards/owasp-asvs-and-ai-security.md` |
| `testing-and-qa` | TDD, Vitest, Jest, Playwright, Cypress, Selenium, Appium, k6, Lighthouse, visual/a11y/mobile/game QA | `references/framework-guides/testing-and-qa-matrix.md` |
| `debugging-and-performance` | 4-phase root-cause debugging, incident triage, memory leaks, Core Web Vitals, bundle & SQL profiling | `references/technology-guides/databases-and-orms.md` |
| `context-engineering` | LLM next-token mechanics, tokenization, degradation, Headroom compression, Caveman concise mode, prompt caching, memory & compaction checkpoints | `references/token-and-model-guides/llm-internals-and-context-budgeting.md` |
| `code-review` | Two-stage staff diff review, least-code-that-works discipline, edge-case & security audit, receiving feedback rigorously | `references/github-repositories/distilled-patterns.md` |

---

## Domain Modules (11)

| Module ID | Coverage | Primary Reference |
| :--- | :--- | :--- |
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
