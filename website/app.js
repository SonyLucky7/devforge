(() => {
  'use strict';

  const SKILLS = [
    { id: 'brain', name: 'Brain (20+ Yr Principal Engineer)', tier: 'core', tokens: 850, kb: 16, summary: 'Top-level 20+ year principal engineer orchestrator: trade-offs, 5-lens failure modes, specialist routing, least-code & surgical rules, token/money guard, final sign-off, and persistent project memory.', keywords: ['brain', 'principal engineer', 'trade-offs', 'decision', 'failure mode', 'project memory', 'orchestrator'], ref: 'skills/brain/references/decision-checklists.md' },
    { id: 'product-engineering', name: 'Product Engineering', tier: 'core', tokens: 650, kb: 12, summary: 'Discovery, MVP slicing, user journeys, onboarding, growth/SEO positioning, KPIs.', keywords: ['product', 'mvp', 'e-commerce', 'ecommerce', 'saas', 'growth', 'marketing', 'launch'], ref: 'references/github-repositories/distilled-patterns.md' },
    { id: 'planning-and-requirements', name: 'Planning & Requirements', tier: 'core', tokens: 700, kb: 14, summary: 'Spec-driven development, RFCs, acceptance criteria, milestone slicing, risk registers.', keywords: ['plan', 'spec', 'requirements', 'rfc', 'prd', 'lifecycle', 'greenfield'], ref: 'references/github-repositories/distilled-patterns.md' },
    { id: 'system-architecture', name: 'System Architecture', tier: 'core', tokens: 850, kb: 18, summary: 'Modular monoliths, microservices, DDD, Clean/Hexagonal, ADRs, codebase graphs, diagrams.', keywords: ['architecture', 'system design', 'ddd', 'microservices', 'monolith', 'adr', 'diagram', 'graph'], ref: 'references/architecture-patterns/distributed-and-clean-architecture.md' },
    { id: 'security-engineering', name: 'Security Engineering', tier: 'core', tokens: 950, kb: 24, summary: 'OWASP Top 10 & ASVS, threat modeling, SAST/CodeQL/variant analysis, secrets, AI prompt-injection defense.', keywords: ['security', 'audit', 'owasp', 'sql injection', 'sqli', 'xss', 'csrf', 'ssrf', 'idor', 'insecure', 'vulnerability', 'hardening', 'stripe', 'e-commerce'], ref: 'references/security-standards/owasp-asvs-and-ai-security.md' },
    { id: 'testing-and-qa', name: 'Testing & QA', tier: 'core', tokens: 850, kb: 20, summary: 'TDD, Vitest, Jest, Playwright, Cypress, Appium, k6 load testing, Lighthouse, visual & game QA.', keywords: ['test', 'testing', 'qa', 'tdd', 'playwright', 'vitest', 'cypress', 'k6', 'e2e', 'load test'], ref: 'references/framework-guides/testing-and-qa-matrix.md' },
    { id: 'debugging-and-performance', name: 'Debugging & Performance', tier: 'core', tokens: 850, kb: 18, summary: 'Root-cause debugging, incident triage, memory leaks, Core Web Vitals, bundle & SQL profiling.', keywords: ['debug', 'error', 'crash', 'slow', 'latency', 'memory leak', 'performance', 'optimize', 'profiling', 'production'], ref: 'references/technology-guides/databases-and-orms.md' },
    { id: 'context-engineering', name: 'Context Engineering', tier: 'core', tokens: 950, kb: 22, summary: 'LLM tokenization, context degradation, Headroom compression, Caveman concise mode, caching, checkpoints.', keywords: ['context', 'token', 'tokens', 'compaction', 'compression', 'caching', 'long-context', 'memory', 'rag', 'mcp'], ref: 'references/token-and-model-guides/llm-internals-and-context-budgeting.md' },
    { id: 'code-review', name: 'Code Review & Simplification', tier: 'core', tokens: 750, kb: 15, summary: 'Two-stage diff review, least-code-that-works discipline, edge cases, PR security audit.', keywords: ['review', 'code review', 'pr', 'diff', 'simplify', 'quality', 'audit'], ref: 'references/github-repositories/distilled-patterns.md' },
    { id: 'frontend-engineering', name: 'Frontend Engineering', tier: 'domain', tokens: 900, kb: 22, summary: 'React, Next.js, Vue, Nuxt, Angular, SvelteKit, Astro, Remix, Tailwind, shadcn/ui, SSR/SSG, PWAs.', keywords: ['frontend', 'website', 'react', 'next.js', 'nextjs', 'vue', 'nuxt', 'angular', 'svelte', 'astro', 'tailwind', 'shadcn', 'pwa', 'e-commerce', 'ecommerce'], ref: 'references/technology-guides/web-frameworks.md' },
    { id: 'backend-engineering', name: 'Backend Engineering', tier: 'domain', tokens: 900, kb: 22, summary: 'Node.js, NestJS, Express, Fastify, Cloudflare Workers, Python/FastAPI/Django, Go, Spring, Laravel, Rust.', keywords: ['backend', 'api', 'nestjs', 'express', 'fastify', 'fastapi', 'django', 'go', 'spring', 'laravel', 'rust', 'server', 'e-commerce', 'ecommerce'], ref: 'references/technology-guides/backend-runtimes.md' },
    { id: 'fullstack-engineering', name: 'Full-Stack Engineering', tier: 'domain', tokens: 800, kb: 18, summary: 'End-to-end typed contracts, auth/RBAC, sessions, realtime SSE/WebSockets, file uploads, queues.', keywords: ['fullstack', 'full-stack', 'e-commerce', 'ecommerce', 'saas', 'realtime', 'websocket', 'lifecycle'], ref: 'references/technology-guides/web-frameworks.md' },
    { id: 'ui-ux-engineering', name: 'UI/UX Engineering', tier: 'domain', tokens: 900, kb: 20, summary: 'Anti-AI-slop art direction, 3-layer design tokens, typography, motion, HTML slides, editorial SVG diagrams.', keywords: ['ui', 'ux', 'design', 'tokens', 'typography', 'layout', 'responsive', 'redesign', 'slides', 'diagram', 'e-commerce', 'website'], ref: 'references/github-repositories/distilled-patterns.md' },
    { id: 'api-integrations', name: 'API & Third-Party Integrations', tier: 'domain', tokens: 850, kb: 18, summary: 'Contract-first REST/GraphQL/gRPC, OpenAPI, OAuth2/OIDC/JWT, rate limits, webhooks, Stripe payments.', keywords: ['api', 'rest', 'graphql', 'grpc', 'openapi', 'oauth', 'jwt', 'webhook', 'stripe', 'payment', 'payments', 'e-commerce'], ref: 'references/technology-guides/backend-runtimes.md' },
    { id: 'database-engineering', name: 'Database Engineering', tier: 'domain', tokens: 950, kb: 24, summary: 'PostgreSQL, MySQL, SQLite, MongoDB, Redis, Supabase RLS, Neon, Firebase, DynamoDB, Prisma, Drizzle.', keywords: ['database', 'sql', 'postgres', 'postgresql', 'mysql', 'sqlite', 'mongodb', 'redis', 'supabase', 'neon', 'firebase', 'prisma', 'drizzle', 'query', 'migration'], ref: 'references/technology-guides/databases-and-orms.md' },
    { id: 'devops-and-cloud', name: 'DevOps & Cloud', tier: 'domain', tokens: 900, kb: 22, summary: 'Docker, Kubernetes, Terraform, GitHub Actions, Nginx, AWS/Azure/GCP/Cloudflare/Vercel, OpenTelemetry.', keywords: ['docker', 'kubernetes', 'k8s', 'terraform', 'ci/cd', 'ci', 'cd', 'github actions', 'nginx', 'aws', 'cloudflare', 'vercel', 'devops'], ref: 'references/deployment-guides/cloud-devops-and-scaling.md' },
    { id: 'deployment-and-scaling', name: 'Deployment & Scaling', tier: 'domain', tokens: 750, kb: 16, summary: 'Zero-downtime rollouts, canary/blue-green deploys, expand-contract migrations, autoscaling, SLOs, DR.', keywords: ['deploy', 'deployment', 'scaling', 'canary', 'blue-green', 'production', 'rollback', 'e-commerce'], ref: 'references/deployment-guides/cloud-devops-and-scaling.md' },
    { id: 'documentation-engineering', name: 'Documentation Engineering', tier: 'domain', tokens: 700, kb: 14, summary: 'READMEs, ADRs, OpenAPI, runbooks, changelogs, editorial diagrams, humanized technical prose.', keywords: ['docs', 'documentation', 'readme', 'changelog', 'runbook', 'humanize', 'adr'], ref: 'references/github-repositories/distilled-patterns.md' },
    { id: 'accessibility', name: 'Accessibility (WCAG 2.2 AA)', tier: 'domain', tokens: 750, kb: 16, summary: 'Semantic HTML, ARIA, keyboard/focus management, contrast, reduced motion, screen readers, 44px targets.', keywords: ['accessibility', 'accessible', 'a11y', 'wcag', 'aria', 'keyboard', 'contrast', 'responsive'], ref: 'references/framework-guides/testing-and-qa-matrix.md' },
    { id: 'maintenance-and-modernization', name: 'Maintenance & Modernization', tier: 'domain', tokens: 750, kb: 15, summary: 'Legacy codebase graphs, characterization tests, strangler-fig migrations, dependency upgrades, tech debt.', keywords: ['refactor', 'legacy', 'modernize', 'upgrade', 'tech debt', 'strangler'], ref: 'references/architecture-patterns/distributed-and-clean-architecture.md' },
    { id: 'mobile-engineering', name: 'Mobile Engineering', tier: 'optional-heavy', tokens: 950, kb: 24, summary: 'Android (Kotlin/Compose/Room), iOS (Swift/SwiftUI), Flutter/Dart, React Native/Expo EAS, IAP, store releases.', keywords: ['mobile', 'android', 'kotlin', 'ios', 'swift', 'flutter', 'react native', 'expo', 'in-app purchase', 'iap'], ref: 'references/technology-guides/mobile-platforms.md' },
    { id: 'desktop-engineering', name: 'Desktop Engineering', tier: 'optional-heavy', tokens: 750, kb: 16, summary: 'Electron hardening, Tauri v2 capabilities, native macOS/Windows/Linux, IPC security, signing, auto-updates.', keywords: ['desktop', 'electron', 'tauri', 'macos', 'winui', 'qt'], ref: 'references/technology-guides/desktop-platforms.md' },
    { id: 'game-engineering', name: 'Game Engineering', tier: 'optional-heavy', tokens: 950, kb: 26, summary: '2D/3D loops, physics, shaders, Unity, Unreal, Godot 4, Phaser, Three.js, Babylon, Bevy, Roblox, anti-cheat.', keywords: ['game', '3d', '2d', 'unity', 'unreal', 'godot', 'phaser', 'three.js', 'bevy', 'roblox', 'shader', 'multiplayer'], ref: 'references/technology-guides/game-engines.md' },
    { id: 'ai-engineering', name: 'AI Engineering', tier: 'optional-heavy', tokens: 950, kb: 24, summary: 'Transformers, embeddings, RAG, vector DBs, agents, tool calling, MCP servers, structured outputs, evals.', keywords: ['ai', 'llm', 'rag', 'mcp', 'agent', 'embeddings', 'vector', 'openai', 'claude', 'gemini', 'eval', 'assistant'], ref: 'references/token-and-model-guides/llm-internals-and-context-budgeting.md' },
  ];

  const AGENTS = [
    { id: 'claude-code', name: 'Claude Code', support: 'verified', project: '.claude/skills/uacms', global: '~/.claude/skills/uacms', companion: 'CLAUDE.md (optional)', defaultChecked: true },
    { id: 'antigravity', name: 'Google Antigravity', support: 'verified', project: '.agents/skills/uacms', global: '~/.gemini/config/skills/uacms', companion: 'GEMINI.md (optional)', defaultChecked: true },
    { id: 'cursor', name: 'Cursor', support: 'verified', project: '.agents/skills/uacms', global: '~/.agents/skills/uacms', companion: '.cursor/rules/uacms.mdc', defaultChecked: true },
    { id: 'codex', name: 'OpenAI Codex', support: 'verified', project: '.agents/skills/uacms', global: '~/.agents/skills/uacms', companion: 'AGENTS.md (optional)', defaultChecked: false },
    { id: 'gemini-cli', name: 'Gemini CLI', support: 'verified', project: '.agents/skills/uacms', global: '~/.agents/skills/uacms', companion: 'GEMINI.md (optional)', defaultChecked: false },
    { id: 'github-copilot', name: 'GitHub Copilot', support: 'verified', project: '.agents/skills/uacms', global: '~/.agents/skills/uacms', companion: '.github/copilot-instructions.md (delimited block)', defaultChecked: false },
    { id: 'opencode', name: 'OpenCode', support: 'verified', project: '.agents/skills/uacms', global: '~/.agents/skills/uacms', companion: 'AGENTS.md (optional)', defaultChecked: false },
    { id: 'windsurf', name: 'Windsurf', support: 'verified', project: '.agents/skills/uacms', global: '~/.agents/skills/uacms', companion: '.windsurf/rules/uacms.md', defaultChecked: false },
    { id: 'cline', name: 'Cline', support: 'verified', project: '.agents/skills/uacms', global: '~/.agents/skills/uacms', companion: '.clinerules/uacms.md', defaultChecked: false },
    { id: 'roo', name: 'Roo Code', support: 'verified', project: '.agents/skills/uacms', global: '~/.agents/skills/uacms', companion: '.roo/rules/uacms.md', defaultChecked: false },
    { id: 'antigravity-cli', name: 'Antigravity CLI (agy)', support: 'verified', project: '.agents/skills/uacms', global: '~/.agents/skills/uacms', companion: 'AGENTS.md (optional)', defaultChecked: false },
    { id: 'universal', name: 'Universal AgentSkills', support: 'verified', project: '.agents/skills/uacms', global: '~/.agents/skills/uacms', companion: 'AGENTS.md (optional)', defaultChecked: false },
    { id: 'continue', name: 'Continue', support: 'experimental', project: '.continue/skills/uacms', global: '~/.continue/skills/uacms', companion: '.continue/rules/uacms.md', defaultChecked: false },
    { id: 'zed', name: 'Zed AI', support: 'experimental', project: '.agents/skills/uacms', global: '~/.agents/skills/uacms', companion: 'AGENTS.md (optional)', defaultChecked: false },
  ];

  const PRESET_COUNTS = {
    complete: { count: 24, kb: 511 },
    'fullstack-web': { count: 20, kb: 426 },
    'mobile-backend': { count: 16, kb: 351 },
    'game-dev': { count: 14, kb: 311 },
    'ai-security': { count: 15, kb: 336 },
    'core-only': { count: 9, kb: 206 },
  };

  function escapeHtml(str) {
    return str
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  }

  const DOMAIN_DEEP_DIVES = [
    {
      id: 'frontend',
      code: '01',
      title: 'Frontend Engineering',
      modules: ['frontend-engineering', 'accessibility'],
      reference: 'references/technology-guides/web-frameworks.md',
      summary: 'Production web interfaces engineered for fast Core Web Vitals, clean server/client boundaries, zero async waterfalls, composable accessible primitives, and rock-solid TypeScript.',
      technologies: ['HTML5', 'CSS3', 'TypeScript', 'React', 'Next.js App Router', 'Vue 3', 'Nuxt', 'Angular', 'Svelte 5 / SvelteKit', 'Astro', 'Remix / React Router', 'Tailwind CSS', 'shadcn/ui & Radix', 'PWAs'],
      whatItCovers: [
        '<strong>Rendering Strategy:</strong> Picks SSG/Islands (Astro), SSR + Streaming (Next.js/Nuxt/SvelteKit/Remix), or CSR SPAs based on real traffic & SEO needs.',
        '<strong>Waterfall &amp; Bundle Elimination:</strong> Parallel data fetching, minimal RSC serialization, dynamic lazy chunks, and zero accidental re-render loops.',
        '<strong>Owned Component Libraries:</strong> Composable Radix/Base UI/shadcn primitives styled with semantic CSS tokens instead of rigid widget overrides.',
        '<strong>State Hierarchy:</strong> URL state → server cache (TanStack Query/SWR/loaders) → local state → minimal global store only when truly cross-tree.',
        '<strong>Browser APIs &amp; PWAs:</strong> Fetch with AbortController, IntersectionObserver, View Transitions, Web Workers, Service Worker cache lifecycles, and Core Web Vitals (LCP, INP, CLS).',
      ],
      whatAgentDelivers: [
        'Clean semantic markup with zero horizontal overflow across 360px–1440px.',
        'Shared Zod validation schemas across forms and server endpoints.',
        'GPU-composited animations respecting prefers-reduced-motion.',
        'Verified production bundle build + automated accessibility checks.',
      ],
    },
    {
      id: 'uiux',
      code: '02',
      title: 'UI/UX & Design Engineering',
      modules: ['ui-ux-engineering', 'accessibility', 'product-engineering'],
      reference: 'references/github-repositories/distilled-patterns.md',
      summary: 'Anti-generic craft system that eliminates cookie-cutter AI templates and enforces intentional visual direction, three-layer design tokens, WCAG 2.2 AA accessibility, and polished visual artifacts.',
      technologies: ['3-Layer Design Tokens', 'Typography Pairing', 'Calibrated Color Systems', 'Responsive Grids', 'Micro-Interactions', 'Motion Design', '2D & 3D Web UI', 'WCAG 2.2 AA', 'Animated HTML Slides', 'Editorial SVG Diagrams'],
      whatItCovers: [
        '<strong>Anti-AI-Slop Craft:</strong> Rejects default purple hero gradients, generic 3-card grids, cliché marketing copy, and uncalibrated fonts—starts with a clear visual direction.',
        '<strong>Design Token Architecture:</strong> Separates Primitive → Semantic → Component CSS variables for clean light/dark and brand consistency.',
        '<strong>Typography &amp; Visual Hierarchy:</strong> Expressive display + legible body pairings, tabular numerals, comfortable 60–75ch body measure, and deliberate negative space.',
        '<strong>Complete Interaction States:</strong> Designs default, hover, focus-visible, active, disabled, loading skeleton, empty, and inline error states.',
        '<strong>Accessibility &amp; Audits:</strong> 4.5:1 text contrast, keyboard navigation, focus trapping in modals, 44px touch targets, UX redesign audits, interactive HTML slide decks, and editorial SVG diagrams.',
      ],
      whatAgentDelivers: [
        'Cohesive visual identity with consistent corner radius, spacing grid, and single disciplined accent.',
        'Full keyboard-navigable, screen-reader friendly WCAG 2.2 AA interfaces.',
        'Humanized UI microcopy free of robotic AI phrasing.',
        'Publication-grade architecture diagrams and presentation decks on demand.',
      ],
    },
    {
      id: 'backend',
      code: '03',
      title: 'Backend, Full-Stack & APIs',
      modules: ['backend-engineering', 'fullstack-engineering', 'api-integrations'],
      reference: 'references/technology-guides/backend-runtimes.md',
      summary: 'Contract-first APIs and resilient server applications across Node.js, Python, Go, Java, PHP, Ruby, .NET, Rust, and Edge runtimes—built with strict validation, uniform errors, and object-level security.',
      technologies: ['Node.js / NestJS / Express / Fastify / Hono', 'Cloudflare Workers & Durable Objects', 'Python / FastAPI / Django / Flask', 'Go', 'Java / Spring Boot', 'PHP / Laravel', 'Ruby on Rails', '.NET', 'Rust (Axum/Actix)', 'REST / OpenAPI / GraphQL / gRPC / WebSockets', 'OAuth 2.0 / OIDC / JWT', 'Stripe Webhooks'],
      whatItCovers: [
        '<strong>Clean Layered Boundaries:</strong> Thin transport handlers → domain services with object-level authz (BOLA/IDOR defense) → parameterized repositories.',
        '<strong>Contract-First APIs:</strong> OpenAPI 3.1 schemas, RFC 9457 uniform error envelopes, cursor pagination, non-breaking versioning, and per-identity rate limiting.',
        '<strong>Payments &amp; Webhooks:</strong> Server-side pricing, raw-body HMAC signature verification, replay protection, and deterministic Idempotency-Key handling.',
        '<strong>Full-Stack Production Flows:</strong> Secure sessions/RBAC, CSRF protection, SSE/WebSocket reconnects, presigned object-storage uploads, Redis caching, and background queues.',
      ],
      whatAgentDelivers: [
        'Strict edge schema validation rejecting malformed or unknown fields.',
        'Graceful SIGTERM shutdown, /healthz & /readyz probes, and structured JSON logs.',
        'Resilient outbound HTTP adapters with explicit timeouts, jittered retries, and circuit breakers.',
        'Contract and negative authorization tests (401/403) before shipping.',
      ],
    },
    {
      id: 'databases',
      code: '04',
      title: 'Database Engineering & ORMs',
      modules: ['database-engineering', 'debugging-and-performance'],
      reference: 'references/technology-guides/databases-and-orms.md',
      summary: 'Data integrity enforced by the database, query optimization proven with EXPLAIN (ANALYZE, BUFFERS), Row-Level Security, and zero-downtime schema migrations across SQL and NoSQL stores.',
      technologies: ['PostgreSQL', 'Supabase (Auth, RLS, Realtime, Edge)', 'Neon Serverless', 'MySQL', 'SQLite (WAL)', 'MongoDB', 'Redis', 'Firebase / Firestore', 'DynamoDB', 'Prisma', 'Drizzle ORM', 'pgvector'],
      whatItCovers: [
        '<strong>Schema &amp; Constraint Hygiene:</strong> Immutable primary keys (IDENTITY / UUIDv7), TIMESTAMPTZ UTC, exact NUMERIC for currency, foreign keys, and check constraints.',
        '<strong>Indexing &amp; Query Tuning:</strong> Composite B-tree column ordering, CONCURRENTLY index creation, partial & GIN indexes, N+1 elimination, and keyset pagination.',
        '<strong>Multi-Tenant RLS &amp; Security Rules:</strong> Supabase Postgres RLS with indexed tenant columns and cached (select auth.uid()) expressions; tested Firestore Security Rules.',
        '<strong>Zero-Downtime Migrations &amp; DR:</strong> Expand → Backfill → Switch → Contract migrations, PgBouncer serverless pooling, automated PITR backups, and restore drills.',
      ],
      whatAgentDelivers: [
        'EXPLAIN-verified index fixes for slow SQL queries.',
        'Reversible migrations safe for N-1 and N application rollouts.',
        'Strict Prisma/Drizzle field selection avoiding over-fetching and N+1 loops.',
        'Safe Redis TTL namespaces and eviction policies.',
      ],
    },
    {
      id: 'mobile-desktop',
      code: '05',
      title: 'Mobile & Desktop Engineering',
      modules: ['mobile-engineering', 'desktop-engineering'],
      reference: 'references/technology-guides/mobile-platforms.md',
      summary: 'Offline-first native and cross-platform apps built for constrained batteries, OS lifecycle kills, hardened desktop IPC, hardware keychains, and App Store / Play Store / OS code-signing compliance.',
      technologies: ['Android (Kotlin, Jetpack Compose, Room, WorkManager)', 'iOS (Swift, SwiftUI, UIKit, Core Data)', 'Flutter & Dart', 'React Native & Expo (Router, EAS)', 'Ionic / Capacitor', 'Electron Hardening', 'Tauri v2', 'SwiftUI macOS / WinUI / Qt'],
      whatItCovers: [
        '<strong>Native &amp; Cross-Platform Mobile:</strong> UDF/MVVM state, offline sync queues, just-in-time permissions, Android Keystore / iOS Keychain, push notifications, and Universal/App Links.',
        '<strong>Store Releases &amp; Monetization:</strong> Server-side IAP receipt verification (StoreKit 2 / Play Billing), EAS runtimeVersion safety, privacy manifests, and staged rollouts.',
        '<strong>Desktop Security Hardening:</strong> Electron contextIsolation + sandbox + strict CSP + validated contextBridge; Tauri v2 least-privilege capability scopes.',
        '<strong>Packaging &amp; Auto-Updates:</strong> macOS Developer ID notarization, Windows Authenticode signing, Linux AppImage/deb/Flatpak, and Ed25519-verified HTTPS auto-updates.',
      ],
      whatAgentDelivers: [
        '60/120fps virtualized mobile feeds with zero main-thread jank.',
        'Secure IPC contracts that validate every payload and sender origin.',
        'OS-native shortcuts, multi-monitor window clamping, and dark/light sync.',
        'Widget/UI tests + release build checklists without leaking signing keys.',
      ],
    },
    {
      id: 'games',
      code: '06',
      title: 'Game Engineering (2D/3D & 12 Engines)',
      modules: ['game-engineering', 'mobile-engineering'],
      reference: 'references/technology-guides/game-engines.md',
      summary: 'Deterministic fixed-timestep game architecture, zero-allocation hot loops, 3D rendering budgets, responsive game feel, server-authoritative multiplayer, and anti-cheat fundamentals.',
      technologies: ['Unity (URP/HDRP, C#)', 'Unreal Engine 5 (C++, Blueprints, GAS)', 'Godot 4 (GDScript/C#)', 'Phaser 3', 'Three.js', 'Babylon.js', 'Bevy (Rust ECS)', 'Roblox Studio (Luau)', 'Shaders & Physics', 'Multiplayer & Anti-Cheat'],
      whatItCovers: [
        '<strong>2D &amp; 3D Core Loops:</strong> Fixed-timestep physics accumulator with render interpolation, collision layers, object pooling, input buffering, coyote time, and damped cameras.',
        '<strong>3D Optimization &amp; Mobile Budgets:</strong> Draw-call batching, GPU instancing, LODs, ASTC/ETC2/KTX2 texture compression, WebGL disposal hygiene, and thermal throttling checks.',
        '<strong>Multiplayer &amp; Game Economy:</strong> Server-authoritative movement/hit/currency validation, client-side prediction & reconciliation, matchmaking, leaderboards, IAP, and ads.',
        '<strong>Save Systems &amp; Testing:</strong> Versioned atomic saves with checksums, cloud conflict resolution, headless simulation/economy unit tests, and memory soak tests.',
      ],
      whatAgentDelivers: [
        'Engine-matched architecture (Unity SRP/ScriptableObjects, Godot Signals, Bevy ECS, Unreal C++).',
        'Zero-GC-allocation frame update paths targeting 16.6ms (60fps) or 8.3ms (120fps).',
        'Anti-cheat boundary separating client visual prediction from server authority.',
        'Accessible toggles (screen shake, flash intensity, remappable controls).',
      ],
    },
    {
      id: 'ai-context',
      code: '07',
      title: 'AI Engineering & Context Mastery',
      modules: ['ai-engineering', 'context-engineering'],
      reference: 'references/token-and-model-guides/llm-internals-and-context-budgeting.md',
      summary: 'Production LLM systems, hybrid RAG, MCP servers, structured outputs, automated evals, plus deep context engineering (tokenization, degradation, Headroom compression, Caveman concise mode, and compaction recovery).',
      technologies: ['OpenAI / Anthropic / Gemini APIs', 'RAG & Hybrid Search', 'Vector Databases', 'MCP Servers & Clients', 'Tool Calling', 'Structured Outputs', 'Streaming (SSE)', 'AI Agents & Orchestration', 'Evals & Observability', 'Prompt Caching', 'Quantization & Fine-Tuning'],
      whatItCovers: [
        '<strong>Volatility Discipline:</strong> Never guesses stale model IDs, prices, or context limits—verifies current official provider documentation first.',
        '<strong>RAG, MCP &amp; Agents:</strong> Structure-aware chunking, pre-retrieval tenant ACL filters, narrow least-privilege MCP tools, Zod-validated structured outputs, and human approval for writes.',
        '<strong>How Models &amp; Context Actually Work:</strong> Next-token prediction, real tokenizer accounting (never treating char/4 as exact billing), "lost-in-the-middle" mitigation, and static-prefix prompt caching.',
        '<strong>Long-Session Survival:</strong> Headroom-style tool-log compression, optional Caveman ultra-concise output mode, persistent session checkpoints, and clean subagent handoffs.',
      ],
      whatAgentDelivers: [
        'Automated golden-dataset eval suites blocking prompt/model regressions in CI.',
        '75–95% lower skill context token overhead via 4-level progressive disclosure.',
        'Prompt-injection and tool-abuse defenses across every AI boundary.',
        'Traceable latency (TTFT), token usage, and per-tenant cost ceilings.',
      ],
    },
    {
      id: 'security',
      code: '08',
      title: 'Security Engineering & Audits',
      modules: ['security-engineering', 'code-review'],
      reference: 'references/security-standards/owasp-asvs-and-ai-security.md',
      summary: 'Mandatory defense-in-depth security covering OWASP Top 10 & ASVS, STRIDE threat modeling, multi-phase verified audits, Semgrep/CodeQL variant analysis, supply-chain hardening, AI security, and authorized-only artifact inspection.',
      technologies: ['OWASP Top 10 & ASVS', 'STRIDE Threat Modeling', 'SQLi / XSS / CSRF / SSRF / IDOR Defense', 'Argon2id & AES-256-GCM', 'Semgrep / CodeQL Methodology', 'Supply-Chain Audits', 'Container & Cloud Security', 'OWASP LLM Top 10', 'Authorized Binary/Bundle Analysis'],
      whatItCovers: [
        '<strong>Multi-Phase Verified Audits:</strong> Maps attack surface → checks authn/authz & injection boundaries → independently verifies every finding → runs variant analysis across sibling endpoints.',
        '<strong>Access Control &amp; Injection Defenses:</strong> Object-level ownership checks, parameterized SQL, shell-free execFile, canonicalized path-traversal & symlink-escape blocking, and SSRF IP allowlists.',
        '<strong>Secrets &amp; Supply Chain:</strong> Zero hardcoded keys/tokens, lockfile & dependency audits, zero execution of uninspected GitHub scripts, and non-root read-only containers.',
        '<strong>AI &amp; Authorized Analysis:</strong> Direct/indirect prompt-injection isolation, RAG tenant ACLs, and strict authorization boundary for static/binary/bundle inspection.',
      ],
      whatAgentDelivers: [
        'Machine-readable vulnerability reports (severity, CWE, file:line, reproducer, remediation).',
        'Failing security regression test written first → verified passing after patch.',
        'Zero secret leakage in logs, errors, git commits, or public files.',
        'Explicit user confirmation gate before security-sensitive changes.',
      ],
    },
    {
      id: 'qa-debug-devops',
      code: '09',
      title: 'Testing, Debugging, DevOps & Scaling',
      modules: ['testing-and-qa', 'debugging-and-performance', 'devops-and-cloud', 'deployment-and-scaling'],
      reference: 'references/deployment-guides/cloud-devops-and-scaling.md',
      summary: 'Evidence-driven QA, 4-phase root-cause debugging, hardened Docker/Kubernetes/Terraform infrastructure, automated CI/CD, OpenTelemetry observability, and zero-downtime scaling & disaster recovery.',
      technologies: ['Vitest / Jest / pytest / Go test', 'Playwright / Cypress / DevTools', 'k6 Load Testing / Lighthouse', 'Docker Multi-Stage', 'Kubernetes', 'Terraform / IaC', 'GitHub Actions / GitLab CI', 'Nginx / Cloudflare / AWS / GCP / Azure / Vercel', 'OpenTelemetry'],
      whatItCovers: [
        '<strong>Full Testing Trophy:</strong> Strict typechecks → deterministic unit tests → real DB/sandbox integration tests → role-based Playwright E2E → visual, a11y, and k6 load thresholds.',
        '<strong>4-Phase Root-Cause Debugging:</strong> Reproduce & observe → isolate & hypothesize → failing regression test before fixing → sibling scan & baseline vs post-fix measurement.',
        '<strong>Hardened DevOps &amp; IaC:</strong> Non-root multi-stage Dockerfiles, K8s probes/limits/PDBs, locked remote Terraform state, least-privilege CI OIDC workflows, and TLS/HSTS Nginx configs.',
        '<strong>Zero-Downtime Shipping:</strong> Rolling/canary/blue-green deploys, feature flags, stateless horizontal autoscaling, RED/USE golden metrics, and PITR restore drills.',
      ],
      whatAgentDelivers: [
        'Iron-law verification: zero completion claims without fresh passing command output.',
        'Zero flaky sleep()-based tests; isolated parallel temp/DB test fixtures.',
        'Reproducible CI/CD pipelines catching type, security, and regression flaws before merge.',
        'Documented rollback plans and disaster-recovery RPO/RTO targets.',
      ],
    },
    {
      id: 'architecture-docs-craft',
      code: '10',
      title: 'Architecture, Code Review, Docs & Modernization',
      modules: ['system-architecture', 'code-review', 'documentation-engineering', 'maintenance-and-modernization', 'planning-and-requirements'],
      reference: 'references/architecture-patterns/distributed-and-clean-architecture.md',
      summary: 'End-to-end engineering leadership: spec-driven plans, modular monolith & Clean/DDD design, codebase knowledge graphs, least-code-that-works reviews, strangler-fig modernization, and natural human documentation.',
      technologies: ['Spec-Driven RFCs', 'ADRs', 'Modular Monolith & Microservices', 'DDD & Clean/Hexagonal', 'Transactional Outbox & Sagas', 'Codebase Graphs', 'Strangler-Fig Migrations', 'OpenAPI & Runbooks', 'Humanized Technical Writing'],
      whatItCovers: [
        '<strong>System Design &amp; Codebase Graphs:</strong> Maps entry points → services → stores → external APIs before editing; writes ADRs recording context, options, trade-offs, and reversibility.',
        '<strong>Two-Stage Staff Reviews:</strong> Spec-compliance audit + deep quality audit (correctness, security, simplicity, performance, tests) with least-code-that-works discipline.',
        '<strong>Safe Legacy Modernization:</strong> Characterization test harness first, incremental strangler-fig seams, one-axis-at-a-time dependency upgrades, and surgical diffs.',
        '<strong>Humanized Docs &amp; Diagrams:</strong> 5-minute READMEs, verified copy-paste commands, Keep-a-Changelog releases, editorial Mermaid/SVG diagrams, and zero robotic AI clichés.',
      ],
      whatAgentDelivers: [
        'Crystal-clear requirements & acceptance criteria before coding starts.',
        'Minimal, readable diffs that never silently cut validation, security, or tests.',
        'Interactive architecture diagrams and accurate developer onboarding docs.',
        'Zero-downtime modernization paths without risky big-bang rewrites.',
      ],
    },
  ];

  function renderDomainDeepDive(activeId) {
    const tabsEl = document.getElementById('domain-tabs');
    const detailEl = document.getElementById('domain-detail');
    if (!tabsEl || !detailEl) return;

    const current = DOMAIN_DEEP_DIVES.find((d) => d.id === activeId) || DOMAIN_DEEP_DIVES[0];

    tabsEl.innerHTML = DOMAIN_DEEP_DIVES.map(
      (d) => `
      <button
        type="button"
        class="domain-tab ${d.id === current.id ? 'active' : ''}"
        role="tab"
        aria-selected="${d.id === current.id ? 'true' : 'false'}"
        data-domain="${d.id}"
      >
        <span>${escapeHtml(d.title)}</span>
        <span class="domain-tab-code">${d.code}</span>
      </button>`
    ).join('');

    tabsEl.querySelectorAll('.domain-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderDomainDeepDive(btn.getAttribute('data-domain'));
      });
    });

    const techTags = current.technologies
      .map((t) => `<span class="tag tag-ref">${escapeHtml(t)}</span>`)
      .join('');
    const moduleTags = current.modules
      .map((m) => `<span class="tag">skills/${escapeHtml(m)}</span>`)
      .join('');

    detailEl.innerHTML = `
      <div class="domain-detail-head">
        <h3>${escapeHtml(current.title)}</h3>
        <div class="tag-list" style="margin:0">${moduleTags}</div>
      </div>
      <p class="domain-detail-summary">${escapeHtml(current.summary)}</p>
      <div class="domain-columns">
        <div>
          <span class="domain-list-title">What This Domain Covers</span>
          <ul class="domain-list">
            ${current.whatItCovers.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
        <div>
          <span class="domain-list-title">What Your AI Agent Delivers</span>
          <ul class="domain-list">
            ${current.whatAgentDelivers.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </div>
      </div>
      <span class="domain-list-title">Technologies, Frameworks &amp; Standards Included</span>
      <div class="tag-list">${techTags}</div>
      <div class="domain-footer-meta">
        <span>On-demand guide: ${escapeHtml(current.reference)}</span>
        <span>100% offline pure Markdown • AgentSkills v1</span>
      </div>
    `;
  }

  renderDomainDeepDive('frontend');

  // =========================================================================
  // 1. Live Skill Router Engine (mirrors installer/router.ts)
  // =========================================================================
  function routePrompt(prompt) {
    const lower = prompt.toLowerCase();
    const scores = new Map();
    let tier = 'T2';
    let tierLabel = 'Focused Single-Domain';

    for (const s of SKILLS) {
      let score = 0;
      for (const kw of s.keywords) {
        const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (new RegExp(`\\b${escaped}\\b`, 'i').test(lower)) {
          score += kw.includes(' ') ? 6 : 4;
        }
      }
      if (score > 0) scores.set(s.id, score);
    }

    const boost = (id, weight) => scores.set(id, (scores.get(id) || 0) + weight);

    if (/\b(e-?commerce|saas|full-?stack project|online store|marketplace)\b/i.test(prompt)) {
      ['product-engineering', 'planning-and-requirements', 'system-architecture', 'ui-ux-engineering',
        'frontend-engineering', 'backend-engineering', 'fullstack-engineering', 'database-engineering',
        'api-integrations', 'security-engineering', 'testing-and-qa', 'deployment-and-scaling'].forEach((id) => boost(id, 10));
      tier = 'T4';
      tierLabel = 'Full Lifecycle / Phased';
    } else if (/\b(vulnerabilit|insecure|security audit|sql injection|sqli|xss|csrf|ssrf|idor|owasp)\b/i.test(prompt)) {
      boost('security-engineering', 14);
      boost('code-review', 8);
      boost('testing-and-qa', 8);
      if (/\bapi\b/i.test(prompt)) { boost('backend-engineering', 9); boost('api-integrations', 9); }
      tier = 'T5';
      tierLabel = 'Incident / Security';
    } else if (/\b(production error|crash|incident|memory leak|debug)\b/i.test(prompt)) {
      boost('debugging-and-performance', 14);
      boost('testing-and-qa', 8);
      tier = 'T5';
      tierLabel = 'Incident / Security';
    }

    if (/\bslow.*query|postgres|postgresql\b/i.test(prompt)) {
      boost('database-engineering', 12);
      if (/slow|latency|optimize/i.test(prompt)) boost('debugging-and-performance', 10);
    }
    if (/\bunity|unreal|godot|3d.*game|2d.*game\b/i.test(prompt)) boost('game-engineering', 14);
    if (/\bmobile|android|ios|flutter|expo|in-app purchase\b/i.test(prompt)) boost('mobile-engineering', 12);
    if (/\brag|mcp|llm|ai assistant\b/i.test(prompt)) { boost('ai-engineering', 14); boost('context-engineering', 10); }
    if (/\bdocker|kubernetes|ci\/?cd|github actions\b/i.test(prompt)) { boost('devops-and-cloud', 14); boost('deployment-and-scaling', 10); }

    const ranked = [...scores.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([id]) => SKILLS.find((s) => s.id === id))
      .filter(Boolean);

    if (tier === 'T2' && ranked.length >= 3) {
      tier = 'T3';
      tierLabel = 'Multi-Domain Feature';
    }

    const limit = tier === 'T4' ? 12 : tier === 'T5' ? 5 : tier === 'T3' ? 4 : 3;
    const selected = ranked.length > 0 ? ranked.slice(0, limit) : [SKILLS[1], SKILLS[7]];
    const refs = [...new Set(selected.map((s) => s.ref))].slice(0, 4);
    const activeSet = tier === 'T4' ? selected.slice(0, 4) : selected;
    const activeTokens = 1100 + activeSet.reduce((sum, s) => sum + s.tokens, 0);
    const monolithTokens = 1100 + SKILLS.reduce((sum, s) => sum + s.tokens, 0) + 18000;
    const savingsPct = Math.round(((monolithTokens - activeTokens) / monolithTokens) * 100);

    return { tier, tierLabel, selected, refs, activeTokens, monolithTokens, savingsPct };
  }

  function renderRouterResult(prompt) {
    const out = document.getElementById('router-output');
    if (!out) return;
    const res = routePrompt(prompt.trim() || 'Build a Next.js website');
    const skillTags = res.selected
      .map((s) => `<span class="tag">${escapeHtml(s.id)}</span>`)
      .join('');
    const refTags = res.refs
      .map((r) => `<span class="tag tag-ref">${escapeHtml(r)}</span>`)
      .join('');

    let phasedHtml = '';
    if (res.tier === 'T4') {
      phasedHtml = `
        <p class="field-label" style="margin-top:14px">Phased Execution (Max 4 concurrent modules in context)</p>
        <ul class="phase-list">
          <li><strong>Phase 1–3:</strong> Discover, Plan &amp; Architect (product, requirements, system architecture)</li>
          <li><strong>Phase 4–5:</strong> Design &amp; Build (UI/UX, frontend, backend, database, payments/APIs)</li>
          <li><strong>Phase 6–8:</strong> Verify, Harden, Review &amp; Ship (security, QA, deployment)</li>
        </ul>`;
    }

    out.innerHTML = `
      <div class="router-summary-grid">
        <div class="stat-box">
          <span class="stat-box-label">Complexity Tier</span>
          <span class="stat-box-val">${escapeHtml(res.tier)} — ${escapeHtml(res.tierLabel)}</span>
        </div>
        <div class="stat-box">
          <span class="stat-box-label">Active Skill Context</span>
          <span class="stat-box-val">~${res.activeTokens.toLocaleString('en-US')} tokens</span>
        </div>
        <div class="stat-box">
          <span class="stat-box-label">Monolith Baseline</span>
          <span class="stat-box-val">~${res.monolithTokens.toLocaleString('en-US')} tokens</span>
        </div>
        <div class="stat-box">
          <span class="stat-box-label">Context Saved</span>
          <span class="stat-box-val savings">${res.savingsPct}% saved</span>
        </div>
      </div>
      <span class="field-label">Routed Skill Modules (${res.selected.length})</span>
      <div class="tag-list">${skillTags}</div>
      <span class="field-label">On-Demand L3 Reference Guides</span>
      <div class="tag-list">${refTags}</div>
      ${phasedHtml}
    `;
  }

  const routerInput = document.getElementById('router-input');
  const routerRun = document.getElementById('router-run');
  if (routerInput && routerRun) {
    renderRouterResult(routerInput.value);
    routerRun.addEventListener('click', () => renderRouterResult(routerInput.value));
    routerInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') renderRouterResult(routerInput.value);
    });
    document.querySelectorAll('.chip[data-prompt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prompt = btn.getAttribute('data-prompt') || '';
        routerInput.value = prompt;
        renderRouterResult(prompt);
      });
    });
  }

  // =========================================================================
  // 2. Interactive Terminal Command & Install-Time Builder
  // =========================================================================
  const builderAgentsEl = document.getElementById('builder-agents');
  const builderScope = document.getElementById('builder-scope');
  const builderPreset = document.getElementById('builder-preset');
  const builderCommand = document.getElementById('builder-command');
  const builderStats = document.getElementById('builder-stats');
  const builderAdvisory = document.getElementById('builder-advisory');
  const builderCopy = document.getElementById('builder-copy');

  function updateBuilder() {
    if (!builderAgentsEl || !builderScope || !builderPreset || !builderCommand || !builderStats || !builderAdvisory) return;
    const selectedAgents = [...builderAgentsEl.querySelectorAll('input:checked')].map((el) => el.value);
    const scope = builderScope.value;
    const preset = builderPreset.value;
    const presetInfo = PRESET_COUNTS[preset] || PRESET_COUNTS.complete;

    let cmd = 'npx universal-ai-coding install';
    if (scope === 'local-only') {
      cmd += ' --local-only';
    } else {
      const agentsList = selectedAgents.length > 0 ? selectedAgents.join(',') : 'universal';
      cmd += ` --agents ${agentsList} --scope ${scope}`;
      if (scope === 'custom') cmd += ' --dir ./my-uacms';
    }
    if (preset !== 'complete') cmd += ` --preset ${preset}`;
    cmd += ' --yes';

    // Deduplicate shared .agents/skills paths
    const uniqueDirs = new Set();
    if (scope === 'local-only' || scope === 'custom') {
      uniqueDirs.add('single');
    } else {
      for (const id of selectedAgents.length > 0 ? selectedAgents : ['universal']) {
        const a = AGENTS.find((x) => x.id === id);
        if (a) uniqueDirs.add(scope === 'global' ? a.global : a.project);
      }
    }
    const targetCount = Math.max(1, uniqueDirs.size);
    const filesCount = (presetInfo.count + 24) * targetCount;
    const diskKb = presetInfo.kb * targetCount;
    const estMs = Math.round(150 + filesCount * 8 + diskKb * 0.4);
    const estLabel = estMs < 1000 ? '< 1 second' : `~${Math.ceil(estMs / 1000)} seconds`;

    builderCommand.textContent = cmd;
    builderStats.innerHTML = `
      <div><dt>Skills Enabled</dt><dd>${presetInfo.count} / 24</dd></div>
      <div><dt>Deduplicated Targets</dt><dd>${targetCount} dir${targetCount === 1 ? '' : 's'}</dd></div>
      <div><dt>Estimated Size</dt><dd>~${diskKb} KB (${filesCount} files)</dd></div>
      <div><dt>Estimated Install Time</dt><dd style="color:var(--accent-bright)">${estLabel}</dd></div>
    `;
    builderAdvisory.textContent =
      `Fast offline install (${estLabel}) — 0 external downloads needed. Every file is verified with SHA-256 checksums before writing.`;
  }

  if (builderAgentsEl) {
    builderAgentsEl.innerHTML = AGENTS.slice(0, 10)
      .map(
        (a) => `
          <label class="agent-check">
            <input type="checkbox" value="${a.id}" ${a.defaultChecked ? 'checked' : ''} />
            <span>${escapeHtml(a.name)}</span>
          </label>`
      )
      .join('');
    builderAgentsEl.addEventListener('change', updateBuilder);
    builderScope?.addEventListener('change', updateBuilder);
    builderPreset?.addEventListener('change', updateBuilder);
    updateBuilder();
  }

  // Copy button wiring
  function bindCopy(btn, getText) {
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(getText());
        btn.textContent = 'Copied';
      } catch {
        btn.textContent = 'Select & Copy';
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 1500);
    });
  }

  document.querySelectorAll('.copy-chip[data-copy]').forEach((btn) => {
    bindCopy(btn, () => btn.getAttribute('data-copy') || '');
  });
  bindCopy(builderCopy, () => builderCommand?.textContent || '');

  // =========================================================================
  // 3. Filterable 23-Skill Explorer
  // =========================================================================
  const skillsGrid = document.getElementById('skills-grid');
  const skillsSearch = document.getElementById('skills-search');
  let activeTier = 'all';

  function renderSkills() {
    if (!skillsGrid) return;
    const q = (skillsSearch?.value || '').trim().toLowerCase();
    const filtered = SKILLS.filter((s) => {
      const tierMatch = activeTier === 'all' || s.tier === activeTier;
      const queryMatch =
        !q ||
        s.id.includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.keywords.some((k) => k.includes(q));
      return tierMatch && queryMatch;
    });

    if (filtered.length === 0) {
      skillsGrid.innerHTML = '<p class="section-desc">No matching skill modules. Try a broader term like React, Postgres, Unity, MCP, or OWASP.</p>';
      return;
    }

    skillsGrid.innerHTML = filtered
      .map(
        (s) => `
        <article class="skill-card">
          <div class="skill-card-head">
            <h3>${escapeHtml(s.name)}</h3>
            <span class="tier-pill ${s.tier === 'core' ? 'core' : ''}">${s.tier === 'optional-heavy' ? 'specialized' : s.tier}</span>
          </div>
          <p>${escapeHtml(s.summary)}</p>
          <div class="skill-covers">
            ${s.keywords.slice(0, 6).map((k) => `<span class="skill-chip">${escapeHtml(k)}</span>`).join('')}
          </div>
          <div class="skill-meta">
            <span>skills/${escapeHtml(s.id)}</span>
            <span>~${s.tokens} tok</span>
          </div>
        </article>`
      )
      .join('');
  }

  document.querySelectorAll('.tab-btn[data-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTier = btn.getAttribute('data-tier') || 'all';
      document.querySelectorAll('.tab-btn[data-tier]').forEach((b) => {
        const isAct = b === btn;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      renderSkills();
    });
  });
  skillsSearch?.addEventListener('input', renderSkills);
  renderSkills();

  // =========================================================================
  // 4. 14-Agent Compatibility Table
  // =========================================================================
  const agentsTbody = document.getElementById('agents-tbody');
  if (agentsTbody) {
    agentsTbody.innerHTML = AGENTS.map(
      (a) => `
      <tr>
        <td><strong>${escapeHtml(a.name)}</strong></td>
        <td><span class="status-badge ${a.support}">${a.support}</span></td>
        <td><code>${escapeHtml(a.project)}</code></td>
        <td><code>${escapeHtml(a.global)}</code></td>
        <td><code>${escapeHtml(a.companion)}</code></td>
      </tr>`
    ).join('');
  }
})();
