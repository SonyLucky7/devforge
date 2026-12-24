# DevForge — Universal AI Coding Master Skill (UACMS)

**One installation. One master skill. Complete engineering knowledge. Intelligent routing. Modular expertise. Multiple AI agents.**

Repository: **https://github.com/SonyLucky7/devforge**  
Live Website: **https://devforge-8re.pages.dev**  
Package: `universal-ai-coding` (`uacms`, npm release pending) • Licence: **MIT** • Node.js `>=20` • Pure-Markdown Skill Payloads (0 Skill Scripts)

---

## What DevForge (UACMS) Can Do

Instead of manually installing 30–50 separate skill repositories—dealing with duplicate rules, host-specific Python/shell hooks, context-window bloat, and unaudited third-party scripts—**DevForge stores 32 modular pure-Markdown skills in one MIT repository** and installs cleanly across **11 verified AI coding agents, 2 experimental agents, and the open AgentSkills standard** (`14` tested sandbox targets):

1. **Brain — 20+ Year Principal Engineer Orchestrator (`skills/brain/SKILL.md`):** Sits above all 31 specialist skills with a mandatory 9-step thinking loop (Recall Memory → Understand → 5-Lens Failure Test → Simplest Approach → Route → Surgical Build → Test → Security Check → Final Review), 6 real-experience rules, and persistent project memory (`.uacms/memory.md`).
2. **Human Craft (`skills/human-craft/SKILL.md`), Full-Site Visual Bug-Hunter QA (`skills/visual-readability-qa/SKILL.md`) & Editorial Web Craft (`skills/editorial-web-craft/SKILL.md`):** Blocks **52 documented AI tells** (zero AI purple/neon colors, zero 3D gimmicks) AND runs an automated **Full-Site Visual Bug-Hunter → Dev-Agent Fix Loop** during development — crawling every section, tab, and viewport (`1440×900`, `1024×768`, `360×800`) to detect text collisions, grid cell overflows, overcrowded/monospace navbars, missing mobile drawers, tiny `<13px` or washed-out text, and deploy/cache bugs, handing structured defect tickets back to the developing agent until **`0` defects** remain.
3. **5 Workflow, Testing & Meta-Engineering Superpowers (`skill-authoring`, `git-workflow`, `browser-testing`, `subagent-orchestration`, `requirements-grilling`):** Author and trigger-eval new `SKILL.md` modules, manage `git worktree` isolation and rigorous code-review reception, automate Playwright/Cypress webapp QA with console/hydration traps, orchestrate parallel subagents cleanly, and grill requirements & domain state machines before writing code.
4. **Automatic AI Coding Agent Detection (11 Verified + 2 Experimental + 1 Open Standard):** Scans your machine automatically for Claude Code, Google Antigravity, Antigravity CLI (`agy`), Cursor, OpenAI Codex, Gemini CLI, GitHub Copilot, OpenCode, Windsurf, Cline, Roo Code *(verified)*, Continue, Zed AI *(experimental)*, and Universal AgentSkills *(open standard)*, and pre-selects the ones you already use.
5. **Interactive Terminal Skill Selector & Dynamic Time Estimator:** Choose the **complete 32-skill library**, a **curated preset** (`fullstack-web`, `mobile-backend`, `game-dev`, `ai-security`, `core-only`), or **cherry-pick individual skills** right in your terminal, with exact file count, disk size, and estimated local install time shown before confirmation.
6. **Progressive-Disclosure Router (75–92% Heuristic Token Savings):** Classifies complexity (`T1`–`T5`) and loads `L0 → L1 → L2 → L3` on demand (~3,800–4,600 active tokens vs ~45,700 full-monolith tokens via the calibrated `chars / 3.5` heuristic in [`installer/router.ts`](installer/router.ts), verified across all 15 scenarios in [`tests/router/evaluation-15-scenarios.test.ts`](tests/router/evaluation-15-scenarios.test.ts)).
7. **52 Open-Source Repositories Audited & Synthesized in One Place:** Live GitHub SPDX license and script-surface audits across 52 top ecosystem repos — distilled into **100% pure portable Markdown skills** with zero bundled third-party scripts (the optional interactive CLI installer lives separately in [`installer/`](installer/) as audited TypeScript).
8. **Security-First Installer, Backups, Safe Updates & Clean Uninstall:** Path-traversal & symlink-escape blocking, atomic writes, SHA-256 `checksums.json`, prompt-injection scanning, zero telemetry, local-modification detection, one-command rollback, `--dry-run`, and manifest-driven uninstall preserving all user files.
9. **Matte Monochrome Light + Dark Website (`website/`):** Live at **https://devforge-8re.pages.dev** (custom `df` brand marks + 512/192/180/32 favicons, dark/light toggle, zero neon, zero 3D, zero personal emails, `llms.txt` + `sitemap.xml`, honest ecosystem comparison, FAQ, live shareable router, all 32 skills, and all 14 installer targets).

---

## Quick Start

### Option 1: Install Directly from GitHub via Skills CLI (Works Today)

```bash
# Install the complete DevForge repository skills
npx skills add SonyLucky7/devforge

# Or install a single standalone skill (e.g., brain or visual-readability-qa)
npx skills add SonyLucky7/devforge --skill brain
npx skills add SonyLucky7/devforge --skill visual-readability-qa
```

### Option 2: Run the Full Interactive 7-Step CLI Installer (Works Today from GitHub)

```bash
git clone https://github.com/SonyLucky7/devforge.git
cd devforge
npm install
npm run build
node dist/installer/index.js install
```

*(Once `universal-ai-coding` v1.0.0 is published to npm, `npx universal-ai-coding install` will launch the exact same 7-step installer directly.)*

The interactive 7-step terminal wizard:
1. Displays the UACMS welcome banner.
2. **Automatically detects** installed AI coding agents on your machine.
3. Lets you install for all detected agents, multi-select from all 14 targets, or install locally (`./uacms`).
4. Lets you select **Current Project**, **Global (User)**, or **Custom Directory** scope.
5. Lets you choose **all 32 skills**, a **curated preset**, or **select individual skills** right in the terminal.
6. Shows a complete pre-flight review (paths, disk estimate, **estimated install time**, `0` external downloads, security gate status) and requests explicit confirmation.
7. Installs atomically with safety backups and prints actual elapsed time plus invoke, update, and uninstall commands.

### Non-Interactive / CI Installation (from cloned repo)

```bash
# Install all 32 skills for all auto-detected agents in the current project
node dist/installer/index.js install --all-detected --scope project --yes

# Install specific agents with a curated preset
node dist/installer/index.js install --agents claude-code,antigravity,cursor --preset fullstack-web --scope project --yes

# Install specific individual skills globally
node dist/installer/index.js install --agents claude-code,antigravity --modules brain,visual-readability-qa,security-engineering --scope global --yes

# Preview everything without writing to disk
node dist/installer/index.js install --all-detected --dry-run --yes
```

---

## CLI Commands

| Command | Description |
| :--- | :--- |
| `node dist/installer/index.js install` | Interactive 7-step installer (or non-interactive via flags) |
| `node dist/installer/index.js status` | Show detected agents and UACMS installation SHA-256 integrity |
| `node dist/installer/index.js route "<task>"` | Run the intelligent skill router on any task (`--json` supported) |
| `node dist/installer/index.js list-agents` | List all 14 supported targets (11 verified + 2 experimental + 1 standard) |
| `node dist/installer/index.js list-skills` | List all 32 modular engineering skills with tier and token estimates |
| `node dist/installer/index.js audit` | Run built-in security scanner and SHA-256 `checksums.json` verification |
| `node dist/installer/index.js update` | Inspect local edits (`--check`), apply updates (`--force`), or `--rollback <backupDir>` |
| `node dist/installer/index.js uninstall` | Cleanly remove ONLY UACMS-managed files & blocks while preserving user files |

*(After npm publication, `npx universal-ai-coding` or `uacms` maps directly to `dist/installer/index.js`.)*

---

## Supported AI Coding Agents (11 Verified + 2 Experimental + 1 Open Standard)

| Target | Support Tier | Project Skills Path | Global Skills Path |
| :--- | :---: | :--- | :--- |
| **Claude Code** | Verified Agent | `.claude/skills/uacms` | `~/.claude/skills/uacms` |
| **Google Antigravity** | Verified Agent | `.agents/skills/uacms` | `~/.gemini/config/skills/uacms` |
| **Antigravity CLI (`agy`)** | Verified Agent | `.agents/skills/uacms` | `~/.agents/skills/uacms` |
| **Cursor** | Verified Agent | `.agents/skills/uacms` + `.cursor/rules/uacms.mdc` | `~/.agents/skills/uacms` |
| **OpenAI Codex** | Verified Agent | `.agents/skills/uacms` | `~/.agents/skills/uacms` |
| **Gemini CLI** | Verified Agent | `.agents/skills/uacms` | `~/.agents/skills/uacms` |
| **GitHub Copilot** | Verified Agent | `.agents/skills/uacms` + managed block | `~/.agents/skills/uacms` |
| **OpenCode** | Verified Agent | `.agents/skills/uacms` | `~/.agents/skills/uacms` |
| **Windsurf** | Verified Agent | `.agents/skills/uacms` + `.windsurf/rules/uacms.md` | `~/.agents/skills/uacms` |
| **Cline** | Verified Agent | `.agents/skills/uacms` + `.clinerules/uacms.md` | `~/.agents/skills/uacms` |
| **Roo Code** | Verified Agent | `.agents/skills/uacms` + `.roo/rules/uacms.md` | `~/.agents/skills/uacms` |
| **Continue** | Experimental | `.continue/skills/uacms` + `.continue/rules/uacms.md` | `~/.continue/skills/uacms` |
| **Zed AI** | Experimental | `.agents/skills/uacms` | `~/.agents/skills/uacms` |
| **Universal AgentSkills** | Open Standard | `.agents/skills/uacms` | `~/.agents/skills/uacms` |

See [docs/supported-agents.md](docs/supported-agents.md) for detection signals, legacy directories, and uninstall rules.

---

## Complete 32-Module Engineering Skill Library

- **Top-Level Meta-Skills, QA & Workflow Superpowers (8):**
  - `brain` — **20+ Year Principal Engineer Orchestrator** (9-step thinking loop, trade-offs, 5-lens failure stress test, specialist routing, token/money guard, persistent `.uacms/memory.md`)
  - `human-craft` — **Zero AI Tells** (52 visual, copywriting, code, and doc detectors; bans AI purple/neon colors and robotic prose)
  - `visual-readability-qa` — **Visual Readability, Navbar & Full-Site Bug-Hunter QA** (automated multi-tab & 3-viewport crawl catching text collisions, cell overflows, crowded/monospace navbars, missing mobile drawers, `<13px` or low-contrast text, handing structured defect tickets back to the developing agent and re-verifying to `0` defects)
  - `skill-authoring` — **Skill Authoring & Triggering Evals** (AgentSkills v1 frontmatter schemas, L0–L3 token caps, positive recall + negative precision trigger evals, security & licence checks)
  - `git-workflow` — **Git Lifecycle, Worktrees & Review Reception** (`git worktree` isolation, atomic commits, non-destructive history guards, PR hygiene, technical code-review reception)
  - `browser-testing` — **Browser Automation & Webapp QA** (Playwright/Cypress E2E, accessible `getByRole` locators, zero arbitrary sleeps, console/hydration/network error traps, DevTools inspection)
  - `subagent-orchestration` — **Subagent Orchestration & Handoffs** (parallel specialist dispatch, isolated worktrees, 5-field brief contracts, closed dev-vs-QA/security review loops, single-agent fallback)
  - `requirements-grilling` — **Requirements Grilling & Domain Modeling** (sharp pre-code assumption grilling, domain entities & hard invariants, explicit state machines, falsifiable Given/When/Then acceptance contracts)
- **Core Disciplines (8):** `product-engineering`, `planning-and-requirements`, `system-architecture`, `security-engineering`, `testing-and-qa`, `debugging-and-performance`, `context-engineering`, `code-review`
- **Engineering Domains (12):** `editorial-web-craft` *(creative zero-3D, zero-neon monochrome broadsheet web design)*, `frontend-engineering`, `backend-engineering`, `fullstack-engineering`, `ui-ux-engineering`, `api-integrations`, `database-engineering`, `devops-and-cloud`, `deployment-and-scaling`, `documentation-engineering`, `accessibility`, `maintenance-and-modernization`
- **Specialized Domains (4):** `mobile-engineering`, `desktop-engineering`, `game-engineering`, `ai-engineering`

*(Install standalone skills today via `npx skills add SonyLucky7/devforge --skill brain` or `--skill visual-readability-qa`, or install all 32 skills via `npx skills add SonyLucky7/devforge`.)*

---

## Detailed Domain Coverage — What Every Area Covers

| Engineering Area | What It Covers & Teaches Your AI Coding Agent | Modules & Guides |
| :--- | :--- | :--- |
| **Frontend Engineering** | HTML5, CSS3, JavaScript, TypeScript, React, Next.js App Router (RSC/SSR/Streaming), Vue 3, Nuxt, Angular (Standalone/Signals), Svelte 5/SvelteKit, Astro Islands, Remix/React Router, Tailwind CSS, composable `shadcn/ui` & Radix/Base UI primitives, async waterfall elimination, bundle splitting, state hierarchy, browser APIs, Core Web Vitals (`LCP`, `INP`, `CLS`), and PWAs | `frontend-engineering`, `references/technology-guides/web-frameworks.md` |
| **UI/UX & Design Craft** | **18 curated visual aesthetic styles**, **24 WCAG 2.2 AA contrast-verified color palettes** (12 dark + 12 light with exact hex ramps), **16 typography pairings** (Display + Body + Mono), 3-layer design tokens (Primitive → Semantic → Component), **8 mandatory interactive UI states**, **12 anti-AI-slop detector rules** (no generic purple hero defaults or cliché copy), **10 editorial HTML+SVG diagram & interactive slide blueprints**, micro-interactions, GPU-composited motion (`prefers-reduced-motion`), 2D/3D web UI, UX audits, and interface redesigns | `ui-ux-engineering`, `accessibility`, `references/technology-guides/ui-ux-design-catalog.md` |
| **Backend & Full-Stack** | Node.js, NestJS, Express, Fastify, Hono, Cloudflare Workers & Durable Objects, Python (FastAPI, Django, Flask), Go, Java (Spring Boot), PHP (Laravel), Ruby on Rails, .NET (ASP.NET Core), Rust (Axum/Actix); clean layered services, edge schema validation, uniform RFC 9457 errors, auth/RBAC/sessions, CSRF, realtime SSE/WebSockets, presigned file uploads, Redis caching, and durable background queues | `backend-engineering`, `fullstack-engineering`, `references/technology-guides/backend-runtimes.md` |
| **APIs & Third-Party Integrations** | Contract-first REST + OpenAPI 3.1, GraphQL (DataLoader + complexity limits), gRPC/Protobuf, WebSockets, non-breaking API versioning, OAuth 2.0 + PKCE / OIDC / JWT verification, rate limiting (`429` + `Retry-After`), raw-body HMAC webhook verification with replay protection, Stripe checkout/PaymentIntents/billing webhooks, idempotency keys, and timeout/jittered-retry HTTP adapters | `api-integrations`, `references/technology-guides/backend-runtimes.md` |
| **Database Engineering** | PostgreSQL, Supabase (Auth, Row-Level Security with indexed columns & cached `auth.uid()`, Realtime, Edge Functions), Neon (serverless pooling & branching), MySQL, SQLite (WAL), MongoDB (schema validation & ESR indexes), Redis (TTLs & eviction), Firebase/Firestore Security Rules, DynamoDB, Prisma, Drizzle ORM, `EXPLAIN (ANALYZE, BUFFERS)` slow-query tuning, `CONCURRENTLY` indexing, expand-contract zero-downtime migrations, PITR backups, and replication | `database-engineering`, `references/technology-guides/databases-and-orms.md` |
| **Mobile Engineering** | Android (Kotlin, Java, Jetpack Compose, UDF/StateFlow, Room, WorkManager, R8, `.aab`), iOS (Swift, SwiftUI, UIKit, SwiftData/Core Data, Keychain, StoreKit 2, privacy manifests), Flutter & Dart (`go_router`, Riverpod/Bloc, responsive `LayoutBuilder`, `dart analyze`), React Native & Expo (Expo Router, New Architecture, EAS Build/Submit/Update), Ionic/Capacitor, offline-first queues, push notifications, Universal/App Links, IAP receipt verification, and Play Store / App Store releases | `mobile-engineering`, `references/technology-guides/mobile-platforms.md` |
| **Desktop Engineering** | Electron hardening (`contextIsolation`, `sandbox`, `nodeIntegration: false`, strict CSP, validated `contextBridge` IPC), Tauri v2 capability-scoped Rust commands, native SwiftUI macOS / WinUI 3 / Qt, OS keychains, native menus/tray, multi-monitor bounds, macOS notarization, Windows Authenticode signing, and cryptographically verified HTTPS auto-updates | `desktop-engineering`, `references/technology-guides/desktop-platforms.md` |
| **Game Engineering (12 Engines)** | 2D & 3D fixed-timestep game loops, collision/physics, zero-allocation pooling, responsive game feel, shaders, cameras, LODs, texture compression (ASTC/ETC2/KTX2), Unity (URP/HDRP), Unreal Engine 5 (C++/Blueprints/GAS), Godot 4 (Scenes/Signals), Phaser 3, Three.js, Babylon.js, Bevy (Rust ECS), Roblox Studio (Luau), PixiJS, Defold, Cocos Creator, GameMaker, server-authoritative multiplayer & prediction, versioned checksummed saves, game economy, mobile optimization, and anti-cheat fundamentals | `game-engineering`, `references/technology-guides/game-engines.md` |
| **AI Engineering** | LLM & transformer fundamentals, live-doc-verified OpenAI/Anthropic/Gemini APIs (never hardcoded stale model IDs or prices), hybrid RAG (dense + BM25 + pre-filter tenant ACLs + reranking), vector databases, AI agents, tool calling, MCP servers/clients (Tools/Resources/Prompts), Zod-validated structured outputs, SSE streaming, model routing/fallbacks, multimodal vision/audio, quantization & fine-tuning gates, automated golden evals, AI observability, and cost caps | `ai-engineering`, `references/token-and-model-guides/llm-internals-and-context-budgeting.md` |
| **Context Engineering & Model Behaviour** | Next-token prediction mechanics, real tokenizer accounting vs rough heuristics, attention & "lost-in-the-middle" degradation, 4-level progressive disclosure (`L0→L1→L2→L3`), Headroom-style tool-output & log compression, optional Caveman ultra-concise output mode, static-prefix prompt caching, persistent session checkpoints, compaction recovery, and compact multi-agent handoffs | `context-engineering`, `core/context-manager.md`, `references/token-and-model-guides/llm-internals-and-context-budgeting.md` |
| **Security Engineering** | OWASP Top 10 & ASVS, STRIDE threat modeling, multi-phase verified security audits, Semgrep/CodeQL SAST & variant analysis, differential PR review, SQLi/XSS/CSRF/SSRF/IDOR/path-traversal/symlink-escape prevention, Argon2id & AEAD crypto, secrets hygiene, supply-chain & container hardening, AI prompt-injection/tool-abuse defenses, and authorized-only binary/bundle analysis | `security-engineering`, `references/security-standards/owasp-asvs-and-ai-security.md` |
| **Testing, QA & Debugging** | RED→GREEN→REFACTOR TDD, Testing Trophy (Vitest, Jest, pytest, Go test, Playwright, Cypress, Selenium, Appium, k6 load/stress/soak, Lighthouse, axe-core a11y, visual regression), zero-`sleep` deterministic waiting, 4-phase root-cause debugging, heap-snapshot memory-leak hunting, flamegraph profiling, and iron-law verification evidence before any completion claim | `testing-and-qa`, `debugging-and-performance`, `references/framework-guides/testing-and-qa-matrix.md` |
| **DevOps, Cloud & Scaling** | Hardened multi-stage non-root Dockerfiles, Kubernetes probes/limits/PDBs, locked remote Terraform IaC, least-privilege GitHub Actions/GitLab CI with OIDC, Linux/shell automation, Nginx TLS/HSTS proxies, AWS/Azure/GCP/Cloudflare/Vercel, OpenTelemetry logs/metrics/traces, canary/blue-green zero-downtime rollouts, autoscaling, SLOs, and verified disaster-recovery restore drills | `devops-and-cloud`, `deployment-and-scaling`, `references/deployment-guides/cloud-devops-and-scaling.md` |
| **Product, Planning, Architecture, Review, Docs & Modernization** | MVP vertical slicing, growth/SEO/positioning, spec-driven RFCs & acceptance criteria, modular monolith vs microservices, DDD/Clean/Hexagonal, ADRs, transactional outbox & circuit breakers, codebase knowledge graphs, least-code-that-works two-stage staff reviews, strangler-fig legacy modernization, OpenAPI/runbooks/changelogs, and natural humanized prose free of AI clichés | `product-engineering`, `planning-and-requirements`, `system-architecture`, `code-review`, `documentation-engineering`, `maintenance-and-modernization` |

Full capability mapping across all 52 audited repositories: [docs/skills-catalog.md](docs/skills-catalog.md) and [references/github-repositories/ecosystem-capabilities-index.md](references/github-repositories/ecosystem-capabilities-index.md).

---

## Automatic Full-Site Visual QA & Bug-Hunter Loop (`visual-readability-qa`)

Most AI coding tools inspect CSS in isolation — shipping broken navbars, faint micro-text, or long captions colliding across narrow grid borders on inner tabs or mobile screens. DevForge's `visual-readability-qa` skill enforces a closed **QA → Developing Agent Fix Loop** during development:

1. **Crawl Every Section, Tab & 3 Viewports:** Automatically inspects `1440×900` (desktop), `1024×768` (laptop), and `360×800` (mobile), clicking through every tab, accordion, drawer, and expandable card.
2. **Detect 7 Real UI Defect Classes:** Text overflow inside non-scrolling cells (`scrollWidth > clientWidth`), sibling bounding-box collisions, bare `1fr` grid blowouts, overcrowded (`>5` links) or monospace navbars, missing mobile drawers, readable text `<12.5px`, low optical contrast, wrapped desktop CTAs, horizontal page scroll, and static-host cache/redirect errors.
3. **Structured Handoff to the Developing Agent:** Emits exact defect tickets (`viewport`, `tab/state`, `selector`, `offending text`, `overflow px`, `root cause`, `fix`) straight to the developing agent.
4. **Fix & Re-Crawl to Zero:** The developing agent patches the root layout/CSS causes (never clipping readable text with `overflow: hidden`) and re-runs the crawler until **`0` defects** pass across every tab and viewport.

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

## Live Website & Cloudflare Pages Deployment

Live site: **https://devforge-8re.pages.dev**

This repository includes the complete, zero-build static website in [`website/`](website/) with production security headers ([`website/_headers`](website/_headers)) and redirects ([`website/_redirects`](website/_redirects)).

### Redeploy via Wrangler CLI
```bash
npx wrangler pages deploy website --project-name devforge --branch main
```

### Or Connect Git Auto-Deploys in Cloudflare Dashboard
1. Cloudflare Dashboard → **Workers & Pages** → select **`devforge`** → connect `SonyLucky7/devforge`.
2. **Production branch:** `main` • **Build command:** *(empty)* • **Build output directory:** `website`.

---

## Verification & Quality Gates

```bash
npm run verify
```

Runs the complete verification pipeline:
1. `npm run typecheck` (`tsc --noEmit`) — 0 TypeScript errors
2. `npm run build` (`tsc -p tsconfig.json`) — clean ESM build
3. `npm run validate:skills` — 33 skills verified (`SKILL.md` + 32 modular skills) against AgentSkills v1 spec & token budgets
4. `npm run audit:security` — 0 findings, 0 scripts inside skill payloads (only pure Markdown)
5. `npm test` — 9 Vitest suites (39 tests including all 15 automated evaluation scenarios)
6. `npm run test:compat` — 14 isolated target sandboxes verified end-to-end (11 verified agents + 2 experimental + 1 open standard)

---

## Documentation & Governance

- [Installation Guide](docs/installation.md) • [Architecture](docs/architecture.md) • [Supported Agents](docs/supported-agents.md) • [Skills Catalog](docs/skills-catalog.md)
- [Token Optimization](docs/token-optimization.md) • [Security Architecture](docs/security.md) • [Licence Compliance](docs/licence-compliance.md)
- [Updating & Rollback](docs/updating.md) • [Uninstalling](docs/uninstall.md) • [Troubleshooting](docs/troubleshooting.md) • [Contributing & Custom Adapters](docs/contributing.md)
- Audit Reports: [REPOSITORY_CATALOG.md](REPOSITORY_CATALOG.md) • [LICENCE_AUDIT.md](LICENCE_AUDIT.md) • [SECURITY_AUDIT.md](SECURITY_AUDIT.md) • [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) • [ATTRIBUTION.md](ATTRIBUTION.md)
