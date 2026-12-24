# DevForge — Universal AI Coding Master Skill (UACMS)

**One installation. One master skill. Complete engineering knowledge. Intelligent routing. Modular expertise. Multiple AI agents.**

Repository: **https://github.com/SonyLucky7/devforge**  
Package: `universal-ai-coding` (`uacms`) • Licence: **MIT** • Node.js `>=20` • Zero External Runtime Dependencies

---

## What DevForge (UACMS) Can Do

Instead of manually installing 30–50 separate skill repositories—dealing with duplicate rules, broken Python/shell plugins, context-window bloat, and unaudited third-party scripts—**DevForge stores everything in one self-contained repository** and gives any compatible AI coding agent complete software-engineering capabilities through a single terminal command:

1. **Brain — 20+ Year Principal Engineer Orchestrator (`skills/brain/SKILL.md`):** Sits above all 23 specialist skills with a mandatory 9-step thinking loop (Recall Memory → Understand → Risks → Simplest Approach → Route → Build → Test → Security Check → Final Review), 6 real-experience rules (Trade-offs first, 5-lens failure thinking, Ponytail least-code, Karpathy surgical discipline, fresh verification proof, Token/API money rule), and persistent project memory (`.uacms/memory.md`).
2. **Automatic AI Coding Agent Detection:** Scans your machine automatically for **14 AI coding agents** (Claude Code, Google Antigravity, Cursor, OpenAI Codex, Gemini CLI, GitHub Copilot, OpenCode, Windsurf, Cline, Roo Code, Antigravity CLI, Continue, Zed AI, and Universal AgentSkills) and pre-selects the ones you already use.
3. **Interactive Terminal Skill Selector:** Right inside your terminal, choose the **complete 24-skill library (`brain` + 23 domains)**, a **curated engineering preset** (`fullstack-web`, `mobile-backend`, `game-dev`, `ai-security`, `core-only`), or **cherry-pick individual skills** to install.
4. **Dynamic Install-Time & Disk Estimator:** Before making any filesystem change, displays exact file count, disk estimate, and **estimated install time** (with a helpful time-saving notice if a large install takes longer, plus actual measured elapsed time on completion).
5. **Intelligent Progressive-Disclosure Router (75–95% Token Savings):** Automatically classifies any task (`T1` Trivial through `T5` Security/Incident), loads only the 1–4 matching domain modules plus exact on-demand `references/` sections, and switches to phased loading for full-lifecycle systems—never wasting context tokens on an entire monolith.
6. **Complete Software Engineering Mastery Across 24 Modular Skills:** Covers Brain Orchestration, Product Discovery, Spec-Driven Planning, System Architecture & Diagrams, Frontend, Backend, Full-Stack, Anti-AI-Slop UI/UX & Slides, Mobile, Desktop, Game Dev across 12 Engines, APIs & Stripe Payments, Databases, AI/RAG/MCP/Evals, OWASP/ASVS Security & Authorized Inspection, Testing & QA, Debugging & Performance, DevOps & Cloud, Deployment & Scaling, Context Engineering (Headroom compression + Caveman concise mode + compaction checkpoints), Humanized Documentation, Code Review, WCAG 2.2 AA Accessibility, and Legacy Modernization.
7. **52 Open-Source Repositories Audited & Synthesized in One Place:** Live GitHub SPDX license and script-surface audits across 52 top ecosystem repos (14,500+ upstream skill files surveyed)—distilled into **100% pure portable Markdown** with zero third-party scripts, zero plugin breakage, and full legal compliance.
8. **Security-First Installer, Backups, Safe Updates & Clean Uninstall:** Enforces path-traversal & symlink-escape blocking, atomic temp-file writes, SHA-256 release checksums, prompt-injection scanning, local-modification detection before updates, one-command rollback, `--dry-run` simulation, and manifest-driven uninstall that preserves every user-created file and custom rule.
9. **Built-In Cloudflare Pages Website (`website/`):** Ships a zero-build, hardened static product site (`devforge-uacms.pages.dev` — clean URL with zero personal email addresses) featuring a live in-browser Skill Router playground, interactive Domain Deep-Dive Explorer, CLI command + install-time builder, filterable 24-skill catalog, and 14-agent matrix.

---

## Quick Start

### Interactive Installation (Recommended)

```bash
npx universal-ai-coding install
```

Or run directly from this GitHub repository:

```bash
git clone https://github.com/SonyLucky7/devforge.git
cd devforge
npm install
npm run build
node dist/installer/index.js install
```

The interactive 7-step terminal wizard:
1. Displays the UACMS welcome banner.
2. **Automatically detects** installed AI coding agents on your machine.
3. Lets you install for all detected agents, multi-select from all 14 agents, or install locally (`./uacms`).
4. Lets you select **Current Project**, **Global (User)**, or **Custom Directory** scope.
5. Lets you choose **all 23 skills**, a **curated preset**, or **select individual skills** right in the terminal.
6. Shows a complete pre-flight review (paths, disk estimate, **estimated install time**, `0` external downloads, security gate status) and requests explicit confirmation.
7. Installs atomically with safety backups and prints actual elapsed time plus invoke, update, and uninstall commands.

### Non-Interactive / CI Installation

```bash
# Install all 23 skills for all auto-detected agents in the current project
npx universal-ai-coding install --all-detected --scope project --yes

# Install specific agents with a curated preset
npx universal-ai-coding install --agents claude-code,antigravity,cursor --preset fullstack-web --scope project --yes

# Install specific individual skills globally
npx universal-ai-coding install --agents claude-code,antigravity --modules frontend-engineering,backend-engineering,security-engineering --scope global --yes

# Preview everything without writing to disk
npx universal-ai-coding install --all-detected --dry-run --yes
```

---

## CLI Commands

| Command | Description |
| :--- | :--- |
| `universal-ai-coding install` | Interactive 7-step installer (or non-interactive via flags) |
| `universal-ai-coding status` | Show detected agents and UACMS installation SHA-256 integrity |
| `universal-ai-coding route "<task>"` | Run the intelligent skill router on any task (`--json` supported) |
| `universal-ai-coding list-agents` | List all 14 supported AI coding agents, support tiers, and detection status |
| `universal-ai-coding list-skills` | List all 23 modular engineering skills with tier and token estimates |
| `universal-ai-coding audit` | Run built-in security scanner and SHA-256 `checksums.json` verification |
| `universal-ai-coding update` | Inspect local edits (`--check`), apply updates (`--force`), or `--rollback <backupDir>` |
| `universal-ai-coding uninstall` | Cleanly remove ONLY UACMS-managed files & blocks while preserving user files |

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

See [docs/supported-agents.md](docs/supported-agents.md) for detection signals, legacy directories, and uninstall rules.

---

## Complete 24-Module Engineering Skill Library

- **Top-Level Meta-Skill (1):** `brain` — **20+ Year Principal Engineer Orchestrator** (trade-offs, 5-lens failure modes, 9-step thinking loop, specialist routing, token/money guard, final sign-off, persistent `.uacms/memory.md` + `skills/brain/references/decision-checklists.md`)
- **Core Disciplines (8):** `product-engineering`, `planning-and-requirements`, `system-architecture`, `security-engineering`, `testing-and-qa`, `debugging-and-performance`, `context-engineering`, `code-review`
- **Engineering Domains (11):** `frontend-engineering`, `backend-engineering`, `fullstack-engineering`, `ui-ux-engineering`, `api-integrations`, `database-engineering`, `devops-and-cloud`, `deployment-and-scaling`, `documentation-engineering`, `accessibility`, `maintenance-and-modernization`
- **Specialized Domains (4):** `mobile-engineering`, `desktop-engineering`, `game-engineering`, `ai-engineering`

*(You can also install `brain` standalone with `npx skills add SonyLucky7/devforge --skill brain`, or install the full suite via `npx universal-ai-coding install`.)*

---

## Detailed Domain Coverage — What Every Area Covers

| Engineering Area | What It Covers & Teaches Your AI Coding Agent | Modules & Guides |
| :--- | :--- | :--- |
| **Frontend Engineering** | HTML5, CSS3, JavaScript, TypeScript, React, Next.js App Router (RSC/SSR/Streaming), Vue 3, Nuxt, Angular (Standalone/Signals), Svelte 5/SvelteKit, Astro Islands, Remix/React Router, Tailwind CSS, composable `shadcn/ui` & Radix/Base UI primitives, async waterfall elimination, bundle splitting, state hierarchy, browser APIs, Core Web Vitals (`LCP`, `INP`, `CLS`), and PWAs | `frontend-engineering`, `references/technology-guides/web-frameworks.md` |
| **UI/UX & Design Craft** | Anti-AI-slop visual direction (no generic templates/purple glow defaults), 3-layer design tokens (Primitive → Semantic → Component), intentional typography pairing & hierarchy, WCAG 2.2 AA contrast calibration, mobile-first responsive grids, micro-interactions, GPU-composited motion (`prefers-reduced-motion`), 2D/3D web interfaces, animated HTML slide decks, editorial HTML+SVG technical diagrams, UX audits, and interface redesigns | `ui-ux-engineering`, `accessibility`, `references/github-repositories/distilled-patterns.md` |
| **Backend & Full-Stack** | Node.js, NestJS, Express, Fastify, Hono, Cloudflare Workers & Durable Objects, Python (FastAPI, Django, Flask), Go, Java (Spring Boot), PHP (Laravel), Ruby on Rails, .NET (ASP.NET Core), Rust (Axum/Actix); clean layered services, edge schema validation, uniform RFC 9457 errors, auth/RBAC/sessions, CSRF, realtime SSE/WebSockets, presigned file uploads, Redis caching, and durable background queues | `backend-engineering`, `fullstack-engineering`, `references/technology-guides/backend-runtimes.md` |
| **APIs & Third-Party Integrations** | Contract-first REST + OpenAPI 3.1, GraphQL (DataLoader + complexity limits), gRPC/Protobuf, WebSockets, non-breaking API versioning, OAuth 2.0 + PKCE / OIDC / JWT verification, rate limiting (`429` + `Retry-After`), raw-body HMAC webhook verification with replay protection, Stripe checkout/PaymentIntents/billing webhooks, idempotency keys, and timeout/jittered-retry HTTP adapters | `api-integrations`, `references/technology-guides/backend-runtimes.md` |
| **Database Engineering** | PostgreSQL, Supabase (Auth, Row-Level Security with indexed columns & cached `auth.uid()`, Realtime, Edge Functions), Neon (serverless pooling & branching), MySQL, SQLite (WAL), MongoDB (schema validation & ESR indexes), Redis (TTLs & eviction), Firebase/Firestore Security Rules, DynamoDB, Prisma, Drizzle ORM, `EXPLAIN (ANALYZE, BUFFERS)` slow-query tuning, `CONCURRENTLY` indexing, expand-contract zero-downtime migrations, PITR backups, and replication | `database-engineering`, `references/technology-guides/databases-and-orms.md` |
| **Mobile Engineering** | Android (Kotlin, Java, Jetpack Compose, UDF/StateFlow, Room, WorkManager, R8, `.aab`), iOS (Swift, SwiftUI, UIKit, SwiftData/Core Data, Keychain, StoreKit 2, privacy manifests), Flutter & Dart (`go_router`, Riverpod/Bloc, responsive `LayoutBuilder`, `dart analyze`), React Native & Expo (Expo Router, New Architecture, EAS Build/Submit/Update), Ionic/Capacitor, offline-first queues, push notifications, Universal/App Links, IAP receipt verification, and Play Store / App Store releases | `mobile-engineering`, `references/technology-guides/mobile-platforms.md` |
| **Desktop Engineering** | Electron hardening (`contextIsolation`, `sandbox`, `nodeIntegration: false`, strict CSP, validated `contextBridge` IPC), Tauri v2 capability-scoped Rust commands, native SwiftUI macOS / WinUI 3 / Qt, OS keychains, native menus/tray, multi-monitor bounds, macOS notarization, Windows Authenticode signing, and cryptographically verified HTTPS auto-updates | `desktop-engineering`, `references/technology-guides/desktop-platforms.md` |
| **Game Engineering (12 Engines)** | 2D & 3D fixed-timestep game loops, collision/physics, zero-allocation pooling, responsive game feel, shaders, cameras, LODs, texture compression (ASTC/ETC2/KTX2), Unity (URP/HDRP), Unreal Engine 5 (C++/Blueprints/GAS), Godot 4 (Scenes/Signals), Phaser 3, Three.js, Babylon.js, Bevy (Rust ECS), Roblox Studio (Luau), server-authoritative multiplayer & prediction, versioned checksummed saves, game economy, mobile optimization, and anti-cheat fundamentals | `game-engineering`, `references/technology-guides/game-engines.md` |
| **AI Engineering** | LLM & transformer fundamentals, live-doc-verified OpenAI/Anthropic/Gemini APIs (never hardcoded stale model IDs or prices), hybrid RAG (dense + BM25 + pre-filter tenant ACLs + reranking), vector databases, AI agents, tool calling, MCP servers/clients (Tools/Resources/Prompts), Zod-validated structured outputs, SSE streaming, model routing/fallbacks, multimodal vision/audio, quantization & fine-tuning gates, automated golden evals, AI observability, and cost caps | `ai-engineering`, `references/token-and-model-guides/llm-internals-and-context-budgeting.md` |
| **Context Engineering & Model Behaviour** | Next-token prediction mechanics, real tokenizer accounting vs rough heuristics, attention & "lost-in-the-middle" degradation, 4-level progressive disclosure (`L0→L1→L2→L3`), Headroom-style tool-output & log compression, optional Caveman ultra-concise output mode, static-prefix prompt caching, persistent session checkpoints, compaction recovery, and compact multi-agent handoffs | `context-engineering`, `core/context-manager.md`, `references/token-and-model-guides/llm-internals-and-context-budgeting.md` |
| **Security Engineering** | OWASP Top 10 & ASVS, STRIDE threat modeling, multi-phase verified security audits, Semgrep/CodeQL SAST & variant analysis, differential PR review, SQLi/XSS/CSRF/SSRF/IDOR/path-traversal/symlink-escape prevention, Argon2id & AEAD crypto, secrets hygiene, supply-chain & container hardening, AI prompt-injection/tool-abuse defenses, and authorized-only binary/bundle analysis | `security-engineering`, `references/security-standards/owasp-asvs-and-ai-security.md` |
| **Testing, QA & Debugging** | RED→GREEN→REFACTOR TDD, Testing Trophy (Vitest, Jest, pytest, Go test, Playwright, Cypress, Selenium, Appium, k6 load/stress/soak, Lighthouse, axe-core a11y, visual regression), zero-`sleep` deterministic waiting, 4-phase root-cause debugging, heap-snapshot memory-leak hunting, flamegraph profiling, and iron-law verification evidence before any completion claim | `testing-and-qa`, `debugging-and-performance`, `references/framework-guides/testing-and-qa-matrix.md` |
| **DevOps, Cloud & Scaling** | Hardened multi-stage non-root Dockerfiles, Kubernetes probes/limits/PDBs, locked remote Terraform IaC, least-privilege GitHub Actions/GitLab CI with OIDC, Linux/shell automation, Nginx TLS/HSTS proxies, AWS/Azure/GCP/Cloudflare/Vercel, OpenTelemetry logs/metrics/traces, canary/blue-green zero-downtime rollouts, autoscaling, SLOs, and verified disaster-recovery restore drills | `devops-and-cloud`, `deployment-and-scaling`, `references/deployment-guides/cloud-devops-and-scaling.md` |
| **Product, Planning, Architecture, Review, Docs & Modernization** | MVP vertical slicing, growth/SEO/positioning, spec-driven RFCs & acceptance criteria, modular monolith vs microservices, DDD/Clean/Hexagonal, ADRs, transactional outbox & circuit breakers, codebase knowledge graphs, least-code-that-works two-stage staff reviews, strangler-fig legacy modernization, OpenAPI/runbooks/changelogs, and natural humanized prose free of AI clichés | `product-engineering`, `planning-and-requirements`, `system-architecture`, `code-review`, `documentation-engineering`, `maintenance-and-modernization` |

Full capability mapping across all 52 audited repositories: [docs/skills-catalog.md](docs/skills-catalog.md) and [references/github-repositories/ecosystem-capabilities-index.md](references/github-repositories/ecosystem-capabilities-index.md).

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

## Deploying the Website on Cloudflare Pages

This repository includes a complete, zero-build static website in [`website/`](website/) with production security headers ([`website/_headers`](website/_headers)), redirects ([`website/_redirects`](website/_redirects)), and Cloudflare configuration ([`website/wrangler.jsonc`](website/wrangler.jsonc)).

### Option 1: Cloudflare Pages Git Integration (Recommended)
1. Open Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select `SonyLucky7/devforge`.
3. Configure build settings:
   - **Project name:** `devforge-uacms` (or `devforge`)
   - **Production branch:** `main`
   - **Build command:** *(leave empty — pure static site)*
   - **Build output directory:** `website`
4. Click **Save and Deploy**.

### Option 2: Direct CLI Deployment via Wrangler
```bash
npx wrangler pages deploy website --project-name devforge-uacms
```

---

## Verification & Quality Gates

```bash
npm run verify
```

Runs the complete verification pipeline:
1. `npm run typecheck` (`tsc --noEmit`) — 0 TypeScript errors
2. `npm run build` (`tsc -p tsconfig.json`) — clean ESM build
3. `npm run validate:skills` — 25 skills verified (`SKILL.md` + `brain` + 23 domains) against AgentSkills v1 spec & token budgets
4. `npm run audit:security` — 0 findings, 0 scripts inside skill payloads
5. `npm test` — 9 Vitest suites (38 tests including all 15 automated evaluation scenarios)
6. `npm run test:compat` — 14/14 AI coding agent sandboxes verified end-to-end

---

## Documentation & Governance

- [Installation Guide](docs/installation.md) • [Architecture](docs/architecture.md) • [Supported Agents](docs/supported-agents.md) • [Skills Catalog](docs/skills-catalog.md)
- [Token Optimization](docs/token-optimization.md) • [Security Architecture](docs/security.md) • [Licence Compliance](docs/licence-compliance.md)
- [Updating & Rollback](docs/updating.md) • [Uninstalling](docs/uninstall.md) • [Troubleshooting](docs/troubleshooting.md) • [Contributing & Custom Adapters](docs/contributing.md)
- Audit Reports: [REPOSITORY_CATALOG.md](REPOSITORY_CATALOG.md) • [LICENCE_AUDIT.md](LICENCE_AUDIT.md) • [SECURITY_AUDIT.md](SECURITY_AUDIT.md) • [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) • [ATTRIBUTION.md](ATTRIBUTION.md)
