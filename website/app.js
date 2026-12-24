(() => {
  'use strict';

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  }

  function bindCopy(btn, getText) {
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(getText());
        btn.textContent = 'Copied';
      } catch {
        btn.textContent = 'Select';
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 1400);
    });
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    bindCopy(btn, () => btn.getAttribute('data-copy') || '');
  });

  // =========================================================================
  // 02 Brain Interactive 9-Step Principal Engineer Ladder
  // =========================================================================
  const BRAIN_RUNGS = [
    { num: '01', title: 'Recall Project Memory', tag: '.uacms/memory.md', body: 'Reads past architectural decisions, bugs avoided, and user preferences before touching the workspace so the agent never resets like a fresh hire.', rule: 'Memory rule: stay under 200 lines; zero secrets or PII.' },
    { num: '02', title: 'Inspect Existing Code & Versions', tag: 'Zero guessing', body: 'Reads manifests, lockfiles, tests, and conventions first. Explicitly says "let me verify" instead of inventing APIs, model IDs, or library options.', rule: 'Intellectual honesty rule: verify files and live docs before writing code.' },
    { num: '03', title: '5-Lens Failure-Mode Stress Test', tag: '20+ yr lens', body: 'Checks what breaks at 10 users, at 10,000 users, offline/timeouts, malformed inputs, and against a determined attacker.', rule: 'Failure rule: edge cases and concurrency are designed upfront, not patched after launch.' },
    { num: '04', title: 'Pick Simplest Correct Approach', tag: 'Trade-offs first', body: 'Weighs cost, delivery speed, operational burden, and reversibility over trendy tech. Defaults to modular monoliths and standard primitives.', rule: 'Ponytail + Money rule: least code that works; estimate token & API spend before heavy runs.' },
    { num: '05', title: 'Route to Minimal Specialist Skills', tag: 'L0 → L1 → L2 → L3', body: 'Loads only the 1–4 domain skills needed for the current phase (keeping context 75–95% leaner) and always activates security on auth, payments, or PII.', rule: 'Progressive disclosure rule: never exceed 4 concurrent domain modules.' },
    { num: '06', title: 'Build in Small Surgical Slices', tag: 'Karpathy rule', body: 'Surfaces assumptions upfront, edits only required lines, avoids drive-by refactors, and rejects placeholder TODO stubs in shipped paths.', rule: 'Surgical rule: minimal diff without ever cutting validation, error handling, or security.' },
    { num: '07', title: 'Run Fresh Verification Commands', tag: 'Proof gate', body: 'Runs typecheck, build, unit/integration/E2E tests, and compatibility sandboxes after the final edit and inspects real exit codes.', rule: 'Iron law: never claim "done" or "fixed" without fresh passing command output.' },
    { num: '08', title: 'Security & Variant Audit', tag: 'Fail closed', body: 'Checks object-level authorization (IDOR), injection, path traversal, symlink escapes, SSRF, secrets, and scans sibling routes for the same bug class.', rule: 'Security gate: zero uninspected scripts; explicit confirmation before sensitive ops.' },
    { num: '09', title: 'Human-Craft Audit & Memory Update', tag: 'Zero AI tells', body: 'Audits final UI, prose, code, and docs against 52 AI tells (zero neon/AI colors, zero buzzwords, zero narrating comments), then records durable lessons in project memory.', rule: 'Final senior sign-off: ships only when it looks and reads genuinely human-engineered.' },
  ];

  const ladderEl = document.getElementById('brain-ladder');
  let activeRung = '01';

  function renderLadder() {
    if (!ladderEl) return;
    ladderEl.innerHTML = BRAIN_RUNGS.map((r) => {
      const open = r.num === activeRung;
      return `
      <div class="rung" role="listitem">
        <button type="button" class="rung-btn" data-rung="${r.num}" aria-expanded="${open}">
          <span class="rung-num">${r.num}</span>
          <span class="rung-title">${escapeHtml(r.title)}</span>
          <span class="rung-tag">${escapeHtml(r.tag)}</span>
        </button>
        ${
          open
            ? `<div class="rung-body">
                <p>${escapeHtml(r.body)}</p>
                <span class="rung-rule">${escapeHtml(r.rule)}</span>
              </div>`
            : ''
        }
      </div>`;
    }).join('');

    ladderEl.querySelectorAll('[data-rung]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const n = btn.getAttribute('data-rung');
        activeRung = activeRung === n ? '' : n;
        renderLadder();
      });
    });
  }
  renderLadder();

  // =========================================================================
  // 03 Before / After Interactive Comparison
  // =========================================================================
  const COMPARE_SCENARIOS = [
    {
      id: 'ui',
      label: 'UI & Colors',
      before: `/* Raw AI website output */
background: linear-gradient(135deg, #6366f1, #a855f7);
box-shadow: 0 0 32px rgba(16, 255, 190, 0.45);
/* + 3 identical icon-in-circle cards
   + "✨ UNLEASH NEXT-GEN SYNERGY"
   + random italic serif word in headline */`,
      after: `/* DevForge: editorial-web-craft + human-craft */
--paper: #f7f5f0;
--ink:   #141311;
--line:  #dfdcd4;
/* Two-column numbered rail (180px | content)
   + code-strip typographic proof bars
   + zero neon, zero 3D, WCAG 2.2 AA contrast */`,
      delta: 'Result: 0 AI purple gradients • 0 neon glows • 0 3D bloat • 100% WCAG 2.2 AA readable',
    },
    {
      id: 'code',
      label: 'Code Simplicity',
      before: `// Initialize the abstract factory manager
class ConfigLoaderStrategyFactoryManager {
  async load(path: string) {
    try {
      // Read the file from disk
      return JSON.parse(fs.readFileSync(path, 'utf8'));
    } catch (e) {
      return {}; // silently hides corrupt config
    }
  }
}`,
      after: `export function loadSkillCatalog(root: string): SkillCatalog {
  const file = path.join(root, 'skills', 'catalog.json');
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  return SkillCatalogSchema.parse(raw);
}`,
      delta: 'Result: 4 clear lines vs bloated factory • strict Zod boundary validation • zero swallowed errors',
    },
    {
      id: 'security',
      label: 'Security Fix',
      before: `// Vulnerable: IDOR + path traversal
app.get('/api/files/:name', (req, res) => {
  const target = path.join(UPLOAD_DIR, req.params.name);
  res.sendFile(target); // allows ../../.env & cross-tenant access
});`,
      after: `app.get('/api/files/:id', requireAuth, async (req, res) => {
  const doc = await files.findOwned(req.params.id, req.user.id);
  if (!doc) return res.status(404).json(problem(404, 'Not found'));
  const safe = assertPathInsideRoot(doc.diskPath, UPLOAD_DIR);
  assertNoSymlinkEscape(safe, UPLOAD_DIR);
  res.sendFile(safe);
});`,
      delta: 'Result: Object-level ownership check + root containment + symlink block + negative 403/404 test',
    },
    {
      id: 'copy',
      label: 'Copy & Docs',
      before: `✨ Elevate Your Workflow with Cutting-Edge AI!
In today's fast-paced digital landscape, our seamless,
robust, and scalable platform isn't just a tool — it's
a paradigm shift empowering teams to unlock potential!`,
      after: `One install. 26 modular skills. 14 coding agents.
Run \`npx universal-ai-coding install\`. It detects installed
agents, hashes 56 files with SHA-256, and writes offline
in under 1 second.`,
      delta: 'Result: Passes Competitor Swap Test • 0 banned AI buzzwords • 100% verifiable facts',
    },
  ];

  const compareTabsEl = document.getElementById('compare-tabs');
  const comparePanelEl = document.getElementById('compare-panel');

  function renderCompare(activeId) {
    if (!compareTabsEl || !comparePanelEl) return;
    const cur = COMPARE_SCENARIOS.find((c) => c.id === activeId) || COMPARE_SCENARIOS[0];
    compareTabsEl.innerHTML = COMPARE_SCENARIOS.map(
      (c) => `<button type="button" class="tab-btn ${c.id === cur.id ? 'active' : ''}" role="tab" aria-selected="${c.id === cur.id}" data-cmp="${c.id}">${escapeHtml(c.label)}</button>`
    ).join('');
    compareTabsEl.querySelectorAll('[data-cmp]').forEach((b) => {
      b.addEventListener('click', () => renderCompare(b.getAttribute('data-cmp')));
    });

    comparePanelEl.innerHTML = `
      <div class="compare-col before">
        <span class="compare-label">Without DevForge (Typical AI Default)</span>
        <pre class="compare-code"><code>${escapeHtml(cur.before)}</code></pre>
      </div>
      <div class="compare-col after">
        <span class="compare-label">With DevForge (Brain + Human Craft + Domain Skill)</span>
        <pre class="compare-code"><code>${escapeHtml(cur.after)}</code></pre>
      </div>
      <div class="compare-delta">${escapeHtml(cur.delta)}</div>
    `;
  }
  renderCompare('ui');

  // =========================================================================
  // 26 SKILLS DATA (Brain + Human Craft + Editorial Web Craft + 23 Domains)
  // =========================================================================
  const SKILLS = [
    {
      id: 'brain',
      name: 'Brain (20+ Yr Principal Engineer)',
      tier: 'core',
      tokens: 850,
      kb: 16,
      summary: 'Top-level principal engineer orchestrator sitting above every skill: 9-step loop, trade-offs, failure modes, memory.',
      keywords: ['brain', 'principal engineer', 'trade-offs', 'decision', 'failure mode', 'project memory', 'orchestrator'],
      ref: 'skills/brain/references/decision-checklists.md',
      details: [
        '5-pillar senior architecture: Honest Identity, 9-step Thinking Loop, Master Routing, 6 Experience Rules, Persistent Memory',
        '5-lens failure test: 10 users, 10,000 users, offline/timeout, malformed input, determined attacker',
        'Trade-offs first + Ponytail least-code + Karpathy surgical changes + fresh verification proof',
        'Token/API cost pre-flight guard + `.uacms/memory.md` compounding knowledge across sessions',
      ],
    },
    {
      id: 'human-craft',
      name: 'Human Craft (Zero AI Tells)',
      tier: 'core',
      tokens: 850,
      kb: 18,
      summary: '52 documented AI-tell detectors across UI, copywriting, code, and docs so output looks and reads human-built.',
      keywords: ['human craft', 'humanize', 'no ai', 'ai tells', 'ai slop', 'no neon', 'no ai colors', 'clean ui'],
      ref: 'skills/human-craft/references/ai-tells-field-guide.md',
      details: [
        '16 UI/Visual tell blockers: zero purple/violet gradients, zero neon glows, zero fake testimonials, zero sparkle icons',
        '16 Prose tell blockers: bans delve/tapestry/elevate/seamless, negative parallelisms, Rule-of-Three & em-dash crutches',
        '12 Code tell blockers: deletes narrating comments, premature factories, silent catch blocks & dummy names',
        '8 Docs/Git tell blockers: Competitor Swap Test, verified commands & concise technical reviews',
      ],
    },
    {
      id: 'editorial-web-craft',
      name: 'Editorial Web Craft (No 3D / No Neon)',
      tier: 'domain',
      tokens: 800,
      kb: 16,
      summary: 'Creative monochrome broadsheet design without 3D or neon: numbered rails, code-strip bars, ladders, Before/After proofs.',
      keywords: ['editorial web', 'monochrome', 'no 3d', 'no neon', 'creative website', 'broadsheet', 'typographic chart', 'cloudflare pages'],
      ref: 'skills/editorial-web-craft/references/creative-patterns.md',
      details: [
        'Two-column numbered section rail (180px index rail | editorial content column) with 1px hairlines',
        'Typographic code-strip comparison bars clipped in CSS (zero chart libraries, zero 3D bloat)',
        'Interactive Before/After split proofs, escalation ladders & live zero-framework playgrounds',
        'Warm monochrome paper-and-ink token scale (<40 KB total assets, CLS=0, strict WCAG AA)',
      ],
    },
    {
      id: 'product-engineering',
      name: 'Product Engineering',
      tier: 'core',
      tokens: 650,
      kb: 12,
      summary: 'Discovery, vertical MVP slicing, user journeys, onboarding, growth/SEO positioning, and PII-safe KPIs.',
      keywords: ['product', 'mvp', 'e-commerce', 'ecommerce', 'saas', 'growth', 'marketing', 'launch'],
      ref: 'references/github-repositories/distilled-patterns.md',
      details: [
        'Now / Next / Never vertical MVP slicing with explicit non-goals',
        'End-to-end journey mapping: Entry → Onboarding → Core Action → Empty/Error → Retention',
        'SEO & conversion clarity: 5-second value prop, Open Graph, JSON-LD, concrete copy',
        'PII-redacted product telemetry (3–5 actionable activation and error events)',
      ],
    },
    {
      id: 'planning-and-requirements',
      name: 'Planning & Requirements',
      tier: 'core',
      tokens: 700,
      kb: 14,
      summary: 'Spec-driven development, RFCs, acceptance criteria, milestone slicing, and risk registers.',
      keywords: ['plan', 'spec', 'requirements', 'rfc', 'prd', 'lifecycle', 'greenfield'],
      ref: 'references/github-repositories/distilled-patterns.md',
      details: [
        'Inspect existing manifests, scripts, tests, and conventions before writing plans',
        'Surface assumptions explicitly + testable Given/When/Then acceptance criteria',
        'Freeze data models, API contracts, error envelopes, and non-functional SLAs upfront',
        'Vertical milestone slicing ensuring zero broken intermediate commits',
      ],
    },
    {
      id: 'system-architecture',
      name: 'System Architecture',
      tier: 'core',
      tokens: 850,
      kb: 18,
      summary: 'Modular monoliths, microservices, DDD, Clean/Hexagonal, ADRs, codebase graphs, and architecture diagrams.',
      keywords: ['architecture', 'system design', 'ddd', 'microservices', 'monolith', 'adr', 'diagram', 'graph'],
      ref: 'references/architecture-patterns/distributed-and-clean-architecture.md',
      details: [
        'Modular monolith default vs justified microservices and event-driven queues',
        'Unidirectional Clean/Hexagonal flow (Adapters → Application → Domain)',
        'Distributed resilience: Transactional Outbox, Idempotency Keys, Circuit Breakers, Sagas',
        'Codebase dependency graphs, ADRs, and Mermaid/SVG architecture maps',
      ],
    },
    {
      id: 'security-engineering',
      name: 'Security Engineering',
      tier: 'core',
      tokens: 950,
      kb: 24,
      summary: 'OWASP Top 10 & ASVS, threat modeling, SAST/CodeQL/variant analysis, secrets, and AI security.',
      keywords: ['security', 'audit', 'owasp', 'sql injection', 'sqli', 'xss', 'csrf', 'ssrf', 'idor', 'insecure', 'vulnerability'],
      ref: 'references/security-standards/owasp-asvs-and-ai-security.md',
      details: [
        '24 security controls: OWASP Top 10, ASVS, OWASP LLM Top 10, STRIDE threat modeling',
        'Multi-phase verified audits + Semgrep/CodeQL variant analysis across sibling routes',
        'IDOR/BOLA, SQLi, XSS, CSRF, SSRF (169.254.169.254), path traversal & symlink escape blocks',
        'Argon2id/AES-256-GCM crypto, zero hardcoded secrets, supply-chain & authorized artifact audits',
      ],
    },
    {
      id: 'testing-and-qa',
      name: 'Testing & QA',
      tier: 'core',
      tokens: 850,
      kb: 20,
      summary: 'TDD, Vitest, Jest, Playwright, Cypress, Appium, k6 load testing, Lighthouse, visual & game QA.',
      keywords: ['test', 'testing', 'qa', 'tdd', 'playwright', 'vitest', 'cypress', 'k6', 'e2e', 'load test'],
      ref: 'references/framework-guides/testing-and-qa-matrix.md',
      details: [
        '9 QA toolchains: Vitest, Jest, pytest, Go test, Playwright, Cypress, Selenium, Appium, k6, Lighthouse',
        '14 testing layers: Unit, Integration, E2E, API, Browser, Visual, A11y, Load/Stress/Soak, Security, Mobile, Game',
        'RED → GREEN → REFACTOR TDD with deterministic waits (zero arbitrary sleep calls)',
        'Accessible Playwright role locators + isolated parallel temp/DB test fixtures',
      ],
    },
    {
      id: 'debugging-and-performance',
      name: 'Debugging & Performance',
      tier: 'core',
      tokens: 850,
      kb: 18,
      summary: '4-phase root-cause debugging, incident triage, memory leaks, Core Web Vitals, bundle & SQL profiling.',
      keywords: ['debug', 'error', 'crash', 'slow', 'latency', 'memory leak', 'performance', 'optimize', 'profiling'],
      ref: 'references/technology-guides/databases-and-orms.md',
      details: [
        '4-phase protocol: Reproduce → Isolate & Hypothesize → Failing Regression Test → Fix & Sibling Scan',
        'Core Web Vitals budgets: LCP <2.5s, INP <200ms, CLS <0.1 + chunk code splitting',
        '3-snapshot heap-diff memory leak isolation across Node.js & Chrome DevTools',
        'Flamegraphs (0x, pprof, py-spy), OpenTelemetry traces & SQL EXPLAIN (ANALYZE, BUFFERS)',
      ],
    },
    {
      id: 'context-engineering',
      name: 'Context Engineering',
      tier: 'core',
      tokens: 950,
      kb: 22,
      summary: 'LLM tokenization, degradation, Headroom compression, Caveman concise mode, prompt caching, checkpoints.',
      keywords: ['context', 'token', 'tokens', 'compaction', 'compression', 'caching', 'long-context', 'memory', 'rag', 'mcp'],
      ref: 'references/token-and-model-guides/llm-internals-and-context-budgeting.md',
      details: [
        '19 model & context disciplines: next-token mechanics, real tokenizers vs coarse heuristics',
        '4-level Progressive Disclosure (L0 → L1 → L2 → L3) saving 75–95% per-turn skill context',
        'Headroom pre-context log compression + optional Caveman ultra-concise output mode',
        'Static-prefix prompt caching, 3-tier memory, compaction recovery & clean subagent briefs',
      ],
    },
    {
      id: 'code-review',
      name: 'Code Review & Simplification',
      tier: 'core',
      tokens: 750,
      kb: 15,
      summary: 'Two-stage diff review, least-code-that-works discipline, edge cases, and PR security checks.',
      keywords: ['review', 'code review', 'pr', 'diff', 'simplify', 'quality', 'audit'],
      ref: 'references/github-repositories/distilled-patterns.md',
      details: [
        'Two-stage staff audit: Stage 1 Spec Compliance → Stage 2 Deep Quality (6 lenses)',
        'Ponytail least-code discipline: strip bloat without cutting validation, security, or tests',
        'Severity-ranked findings (Blocker / Major / Minor) pinned to exact files and lines',
        'Evidence-based review reception: verify technically before accepting questionable suggestions',
      ],
    },
    {
      id: 'frontend-engineering',
      name: 'Frontend Engineering',
      tier: 'domain',
      tokens: 900,
      kb: 22,
      summary: 'React, Next.js, Vue, Nuxt, Angular, SvelteKit, Astro, Remix, Tailwind, shadcn/ui, SSR/SSG, PWAs.',
      keywords: ['frontend', 'website', 'react', 'next.js', 'nextjs', 'vue', 'nuxt', 'angular', 'svelte', 'astro', 'tailwind', 'shadcn', 'pwa'],
      ref: 'references/technology-guides/web-frameworks.md',
      details: [
        '14 web stacks: HTML5, CSS3, TS, React, Next.js, Vue 3, Nuxt, Angular, Svelte 5, Astro, Remix, Tailwind, shadcn/ui, Radix',
        '3 rendering modes: Static/Islands (Astro), SSR+Streaming, CSR SPA',
        'Eliminates async waterfalls (Promise.all), RSC prop bloat, and wasted re-renders',
        '4-layer state hierarchy (URL → Server Cache → Local → Minimal Global) + PWAs',
      ],
    },
    {
      id: 'backend-engineering',
      name: 'Backend Engineering',
      tier: 'domain',
      tokens: 900,
      kb: 22,
      summary: 'Node.js, NestJS, Express, Fastify, Cloudflare Workers, Python/FastAPI/Django, Go, Spring, Laravel, Rust.',
      keywords: ['backend', 'api', 'nestjs', 'express', 'fastify', 'fastapi', 'django', 'go', 'spring', 'laravel', 'rust', 'server'],
      ref: 'references/technology-guides/backend-runtimes.md',
      details: [
        '16 runtimes: Node/NestJS/Express/Fastify/Hono, Cloudflare Workers+DO, FastAPI/Django/Flask, Go, Spring, Laravel, Rails, .NET, Rust',
        'Clean layers: Transport → Domain Service (object-level RBAC) → Parameterized Repository',
        'RFC 9457 uniform error envelopes, strict edge validation, zero stack-trace leakage',
        'Graceful SIGTERM draining, /healthz & /readyz probes, redacted JSON logs & workers',
      ],
    },
    {
      id: 'fullstack-engineering',
      name: 'Full-Stack Engineering',
      tier: 'domain',
      tokens: 800,
      kb: 18,
      summary: 'End-to-end typed contracts, auth/RBAC, sessions, realtime SSE/WebSockets, file uploads, caching.',
      keywords: ['fullstack', 'full-stack', 'e-commerce', 'ecommerce', 'saas', 'realtime', 'websocket', 'lifecycle'],
      ref: 'references/technology-guides/web-frameworks.md',
      details: [
        'Shared Zod/OpenAPI/GraphQL/tRPC schemas validated at both client and server boundaries',
        'Secure HttpOnly cookie sessions, CSRF protection & strict server-only env isolation',
        'Realtime SSE & WebSockets with exponential backoff and resync cursors',
        'Presigned S3/R2/GCS uploads with MIME verification + multi-layer CDN/Redis caching',
      ],
    },
    {
      id: 'ui-ux-engineering',
      name: 'UI/UX Engineering',
      tier: 'domain',
      tokens: 900,
      kb: 20,
      summary: '18 visual styles, 24 non-neon WCAG palettes, 16 font pairings, 12 anti-slop rules, 8 UI states, 10 diagram/slide blueprints.',
      keywords: ['ui', 'ux', 'design', 'tokens', 'typography', 'palettes', 'layout', 'responsive', 'redesign', 'slides', 'diagram'],
      ref: 'references/technology-guides/ui-ux-design-catalog.md',
      details: [
        '18 visual styles + 24 matte non-neon WCAG 2.2 AA palettes (12 light + 12 dark, exact hex)',
        '16 curated Display + Body + Mono font pairings + 3-layer CSS token architecture',
        '12 anti-AI-slop rules banning AI purple/neon colors, wrapped CTAs & empty bento tiles',
        '8 mandatory UI states + 10 editorial SVG diagram & interactive HTML slide blueprints',
      ],
    },
    {
      id: 'api-integrations',
      name: 'API & Third-Party Integrations',
      tier: 'domain',
      tokens: 850,
      kb: 18,
      summary: 'Contract-first REST/GraphQL/gRPC, OpenAPI, OAuth2/OIDC/JWT, rate limits, webhooks, Stripe payments.',
      keywords: ['api', 'rest', 'graphql', 'grpc', 'openapi', 'oauth', 'jwt', 'webhook', 'stripe', 'payment', 'payments'],
      ref: 'references/technology-guides/backend-runtimes.md',
      details: [
        '5 protocols: REST + OpenAPI 3.1, GraphQL (DataLoader + depth limits), gRPC, WebSockets, SSE',
        'OAuth 2.0 + PKCE, OIDC, strict JWT alg/iss/aud/exp validation & per-identity rate limits',
        'Stripe billing: server-side pricing, Idempotency-Key headers, raw-body HMAC webhook verification',
        'Thin third-party SDK adapters with timeouts, jittered retries & circuit breakers',
      ],
    },
    {
      id: 'database-engineering',
      name: 'Database Engineering',
      tier: 'domain',
      tokens: 950,
      kb: 24,
      summary: 'PostgreSQL, MySQL, SQLite, MongoDB, Redis, Supabase RLS, Neon, Firebase, DynamoDB, Prisma, Drizzle.',
      keywords: ['database', 'sql', 'postgres', 'postgresql', 'mysql', 'sqlite', 'mongodb', 'redis', 'supabase', 'neon', 'firebase', 'prisma', 'drizzle', 'query'],
      ref: 'references/technology-guides/databases-and-orms.md',
      details: [
        '11 stores & ORMs: Postgres, Supabase, Neon, MySQL, SQLite WAL, MongoDB, Redis, Firebase, DynamoDB, Prisma, Drizzle',
        '5 index types: Composite B-Tree, Partial, GIN, HNSW (pgvector), CONCURRENTLY',
        'Supabase multi-tenant RLS with indexed columns & cached (select auth.uid()); tested Firestore rules',
        '4-step zero-downtime Expand → Backfill → Switch → Contract migrations + PITR drills',
      ],
    },
    {
      id: 'devops-and-cloud',
      name: 'DevOps & Cloud',
      tier: 'domain',
      tokens: 900,
      kb: 22,
      summary: 'Docker, Kubernetes, Terraform, GitHub Actions, Nginx, AWS/Azure/GCP/Cloudflare/Vercel, OpenTelemetry.',
      keywords: ['docker', 'kubernetes', 'k8s', 'terraform', 'ci/cd', 'ci', 'cd', 'github actions', 'nginx', 'aws', 'cloudflare', 'vercel', 'devops'],
      ref: 'references/deployment-guides/cloud-devops-and-scaling.md',
      details: [
        '15 platforms: Git, GitHub Actions, GitLab CI, Docker, K8s, Terraform, Linux, Nginx, AWS, Azure, GCP, Cloudflare, Vercel, OpenTelemetry',
        'Hardened multi-stage non-root Dockerfiles + Kubernetes securityContext, probes & PDBs',
        'Encrypted locked remote Terraform state + least-privilege OIDC CI/CD pipelines',
        'Observability triad: structured redacted JSON logs, RED/USE metrics & distributed tracing',
      ],
    },
    {
      id: 'deployment-and-scaling',
      name: 'Deployment & Scaling',
      tier: 'domain',
      tokens: 750,
      kb: 16,
      summary: 'Zero-downtime rollouts, canary/blue-green deploys, migration safety, autoscaling, SLOs, DR.',
      keywords: ['deploy', 'deployment', 'scaling', 'canary', 'blue-green', 'production', 'rollback'],
      ref: 'references/deployment-guides/cloud-devops-and-scaling.md',
      details: [
        'Pre-deploy readiness: startup env schema checks, N-1 backward-compatible migrations, smoke tests',
        'Progressive delivery: Rolling (maxUnavailable: 0), Blue-Green, Canary & feature kill switches',
        'Stateless horizontal autoscaling + CDN/Redis read scaling + load-shedding backpressure',
        'Defined RPO/RTO targets, encrypted backups, WAL/PITR archiving & quarterly restore drills',
      ],
    },
    {
      id: 'documentation-engineering',
      name: 'Documentation Engineering',
      tier: 'domain',
      tokens: 700,
      kb: 14,
      summary: 'READMEs, ADRs, OpenAPI, runbooks, changelogs, editorial diagrams, and natural human writing.',
      keywords: ['docs', 'documentation', 'readme', 'changelog', 'runbook', 'humanize', 'adr'],
      ref: 'references/github-repositories/distilled-patterns.md',
      details: [
        '12 artifact formats: READMEs, ADRs, OpenAPI 3.1, DB docs, onboarding, runbooks, changelogs, release notes, SVG diagrams, HTML slides',
        'Zero robotic AI prose: concrete verbs, real numbers, and verified copy-paste commands',
        'Why-not-what inline comments explaining invariants and subtle edge cases',
        'Every documented flag, path, and link checked directly against the live repo',
      ],
    },
    {
      id: 'accessibility',
      name: 'Accessibility (WCAG 2.2 AA)',
      tier: 'domain',
      tokens: 750,
      kb: 16,
      summary: 'Semantic HTML, ARIA, keyboard/focus management, contrast, reduced motion, screen readers, 44px targets.',
      keywords: ['accessibility', 'accessible', 'a11y', 'wcag', 'aria', 'keyboard', 'contrast', 'responsive'],
      ref: 'references/framework-guides/testing-and-qa-matrix.md',
      details: [
        '5 non-negotiable WCAG 2.1/2.2 AA rules: Semantic HTML first, full keyboard traversal, verified contrast',
        '4.5:1 normal text & 3:1 large text/UI controls; never rely on color alone',
        'Modal focus trapping, Escape dismissal, focus restoration, aria-describedby & aria-live regions',
        '320px/200% zoom reflow with zero horizontal scroll, 44×44px touch targets & reduced motion',
      ],
    },
    {
      id: 'maintenance-and-modernization',
      name: 'Maintenance & Modernization',
      tier: 'domain',
      tokens: 750,
      kb: 15,
      summary: 'Legacy codebase graphs, characterization tests, strangler-fig migrations, upgrades, tech debt paydown.',
      keywords: ['refactor', 'legacy', 'modernize', 'upgrade', 'tech debt', 'strangler'],
      ref: 'references/architecture-patterns/distributed-and-clean-architecture.md',
      details: [
        'Map entry points → services → stores → churn hotspots before touching unfamiliar code',
        'Characterization test harness proving parity before structural refactors',
        'Strangler-fig incremental migration seams avoiding risky big-bang rewrites',
        'One-axis-at-a-time dependency/runtime upgrades + aggressive dead-code removal',
      ],
    },
    {
      id: 'mobile-engineering',
      name: 'Mobile Engineering',
      tier: 'optional-heavy',
      tokens: 950,
      kb: 24,
      summary: 'Android (Kotlin/Compose/Room), iOS (Swift/SwiftUI), Flutter/Dart, React Native/Expo EAS, IAP, store releases.',
      keywords: ['mobile', 'android', 'kotlin', 'ios', 'swift', 'flutter', 'react native', 'expo', 'in-app purchase', 'iap'],
      ref: 'references/technology-guides/mobile-platforms.md',
      details: [
        '6 mobile stacks: Android Kotlin/Compose, Android Java/XML, iOS Swift/SwiftUI/UIKit, Flutter/Dart, React Native/Expo, Ionic/Capacitor',
        'Offline-first queues, Room/SwiftData/MMKV local stores, WorkManager background sync',
        'Android Keystore / iOS Keychain, Universal/App Links, cold-start push routing',
        '60/120fps scrolling, server-side StoreKit 2 / Play Billing validation & EAS runtimeVersion safety',
      ],
    },
    {
      id: 'desktop-engineering',
      name: 'Desktop Engineering',
      tier: 'optional-heavy',
      tokens: 750,
      kb: 16,
      summary: 'Electron hardening, Tauri v2 capabilities, native macOS/Windows/Linux, IPC security, signing, auto-updates.',
      keywords: ['desktop', 'electron', 'tauri', 'macos', 'winui', 'qt'],
      ref: 'references/technology-guides/desktop-platforms.md',
      details: [
        '5 toolkits: Electron, Tauri v2 (Rust), SwiftUI macOS, WinUI 3 / .NET MAUI, Qt/GTK',
        'Electron lockdown: contextIsolation, sandbox, nodeIntegration: false, strict CSP & contextBridge',
        'Tauri v2 least-privilege capability JSON scopes + OS Keychain secrets',
        'macOS notarization, Windows Authenticode signing & Ed25519 HTTPS auto-updates',
      ],
    },
    {
      id: 'game-engineering',
      name: 'Game Engineering',
      tier: 'optional-heavy',
      tokens: 950,
      kb: 26,
      summary: '2D/3D loops, physics, shaders, Unity, Unreal, Godot 4, Phaser, Three.js, Babylon, Bevy, Roblox, anti-cheat.',
      keywords: ['game', '3d', '2d', 'unity', 'unreal', 'godot', 'phaser', 'three.js', 'bevy', 'roblox', 'shader', 'multiplayer'],
      ref: 'references/technology-guides/game-engines.md',
      details: [
        '8 major engines (12-engine synthesis): Unity, Unreal 5, Godot 4, Phaser 3, Three.js, Babylon.js, Bevy ECS, Roblox Studio',
        'Fixed-timestep physics simulation + interpolation + zero-GC object pooling (16.6ms / 8.3ms budgets)',
        '3D mobile tuning: SRP Batcher, GPU instancing, LODs, ASTC/ETC2/KTX2 textures, WebGL disposal',
        'Server-authoritative multiplayer prediction/reconciliation, checksummed saves, economy & anti-cheat',
      ],
    },
    {
      id: 'ai-engineering',
      name: 'AI Engineering',
      tier: 'optional-heavy',
      tokens: 950,
      kb: 24,
      summary: 'Transformers, embeddings, RAG, vector DBs, agents, tool calling, MCP servers, structured outputs, evals.',
      keywords: ['ai', 'llm', 'rag', 'mcp', 'agent', 'embeddings', 'vector', 'openai', 'claude', 'gemini', 'eval', 'assistant'],
      ref: 'references/token-and-model-guides/llm-internals-and-context-budgeting.md',
      details: [
        '28 AI engineering disciplines: transformers, quantization, fine-tuning gates, multimodal vision/audio',
        'Live-verified OpenAI/Anthropic/Gemini integrations (never hardcodes stale model IDs or prices)',
        'Hybrid RAG (dense + BM25 + pre-filter tenant ACLs) & least-privilege MCP servers',
        'Zod structured outputs, SSE streaming, model fallbacks, golden CI evals & prompt-injection defense',
      ],
    },
  ];

  const AGENTS = [
    { id: 'claude-code', name: 'Claude Code', support: 'verified', project: '.claude/skills/uacms', global: '~/.claude/skills/uacms', companion: 'CLAUDE.md (optional)', defaultChecked: true },
    { id: 'antigravity', name: 'Google Antigravity', support: 'verified', project: '.agents/skills/uacms', global: '~/.gemini/config/skills/uacms', companion: 'GEMINI.md (optional)', defaultChecked: true },
    { id: 'cursor', name: 'Cursor', support: 'verified', project: '.agents/skills/uacms', global: '~/.agents/skills/uacms', companion: '.cursor/rules/uacms.mdc', defaultChecked: true },
    { id: 'codex', name: 'OpenAI Codex', support: 'verified', project: '.agents/skills/uacms', global: '~/.agents/skills/uacms', companion: 'AGENTS.md (optional)', defaultChecked: false },
    { id: 'gemini-cli', name: 'Gemini CLI', support: 'verified', project: '.agents/skills/uacms', global: '~/.agents/skills/uacms', companion: 'GEMINI.md (optional)', defaultChecked: false },
    { id: 'github-copilot', name: 'GitHub Copilot', support: 'verified', project: '.agents/skills/uacms', global: '~/.agents/skills/uacms', companion: '.github/copilot-instructions.md (block)', defaultChecked: false },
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
    complete: { count: 26, kb: 545 },
    'fullstack-web': { count: 22, kb: 460 },
    'mobile-backend': { count: 17, kb: 370 },
    'game-dev': { count: 15, kb: 330 },
    'ai-security': { count: 16, kb: 355 },
    'core-only': { count: 10, kb: 224 },
  };

  // =========================================================================
  // 04 Complete 10-Discipline Monograph Explorer
  // =========================================================================
  const UIUX_PALETTE_SAMPLES = [
    { name: 'Editorial Paper', mode: 'Light • AA', colors: ['#F7F5F0', '#FFFFFF', '#DFDCD4', '#57534C', '#141311'] },
    { name: 'Swiss Slate Ink', mode: 'Light • AA', colors: ['#FAFAFA', '#FFFFFF', '#E5E7EB', '#111317', '#1F3A5F'] },
    { name: 'Forest Ledger', mode: 'Light • AA', colors: ['#F7F9F8', '#FFFFFF', '#DCE4E0', '#131F1A', '#1E4D3B'] },
    { name: 'Terracotta Paper', mode: 'Light • AA', colors: ['#F8F7F5', '#FFFFFF', '#E2E0DC', '#1E242B', '#9A3B26'] },
    { name: 'Matte Slate Ink', mode: 'Dark • AA', colors: ['#121417', '#1A1D22', '#2B303A', '#F3F4F6', '#7C93B0'] },
    { name: 'Graphite Sage', mode: 'Dark • AA', colors: ['#131614', '#1B1F1D', '#2C332F', '#F2F5F3', '#7A9A86'] },
  ];

  const UIUX_FONT_SAMPLES = [
    { pair: 'Geist + Geist Mono', use: 'DevTools & Infrastructure' },
    { pair: 'Satoshi + JetBrains Mono', use: 'Products & Studios' },
    { pair: 'Cabinet Grotesk + IBM Plex Mono', use: 'Modular Launches' },
    { pair: 'Plus Jakarta Sans + Fira Code', use: 'Web Applications' },
    { pair: 'Manrope + JetBrains Mono', use: 'Fintech & Telemetry' },
    { pair: 'System UI + UI Monospace', use: 'Zero-Latency Static Sites' },
  ];

  const DOMAIN_DEEP_DIVES = [
    {
      id: 'uiux',
      code: '01',
      title: 'UI/UX, Human Craft & Editorial Web',
      modules: ['ui-ux-engineering', 'human-craft', 'editorial-web-craft', 'accessibility'],
      reference: 'references/technology-guides/ui-ux-design-catalog.md',
      showUiUxShowcase: true,
      metrics: [
        { num: '24', lbl: 'Matte Non-Neon Palettes' },
        { num: '16', lbl: 'Curated Font Pairings' },
        { num: '18', lbl: 'Visual Aesthetic Styles' },
        { num: '52', lbl: 'AI-Tell Detectors Blocked' },
      ],
      summary: 'Complete anti-AI-slop design library: 24 matte WCAG 2.2 AA palettes (zero AI purple/neon), 16 font pairings, 18 styles, 8 mandatory UI states, 52 visual/prose/code AI-tell checks, and creative monochrome editorial broadsheet patterns (zero 3D bloat).',
      technologies: ['24 Matte Palettes', '16 Font Pairings', '18 Styles', '52 AI-Tell Detectors', '3-Layer CSS Tokens', '8 UI States', 'WCAG 2.2 AA', 'Numbered Rails & Code-Strip Bars', '10 SVG Diagrams & HTML Slides'],
      whatItCovers: [
        '<strong>Zero AI Colors &amp; Zero Neon:</strong> Bans purple/violet gradients, neon cyan/lime halos, dark cyber-grids, and fake sparkle headings.',
        '<strong>Editorial Creativity Without 3D:</strong> Uses numbered section rails, typographic code-strip data bars, Before/After proofs, and escalation ladders.',
        '<strong>52 AI-Tell Detectors:</strong> Strips robotic writing ("delve", "elevate", "seamless", em-dash crutches, Rule-of-Three loops) and AI template layouts.',
        '<strong>WCAG 2.2 AA Accessibility:</strong> >=4.5:1 text contrast, 44px tap targets, visible focus rings, modal focus trapping, and prefers-reduced-motion.',
      ],
      whatAgentDelivers: [
        'Calm, distinctive, human-authored interfaces that pass senior designer inspection.',
        'Complete interactive states: default, hover, focus-visible, active, disabled, loading, empty, error.',
        'Crisp copy passing the Competitor Swap Test with zero fake testimonials.',
        'Publication-ready HTML+SVG diagrams and interactive HTML slide decks.',
      ],
    },
    {
      id: 'frontend',
      code: '02',
      title: 'Frontend Engineering',
      modules: ['frontend-engineering', 'accessibility'],
      reference: 'references/technology-guides/web-frameworks.md',
      metrics: [
        { num: '14', lbl: 'Web Frameworks & Primitives' },
        { num: '3', lbl: 'Rendering Modes (SSG/SSR/CSR)' },
        { num: '<2.5s', lbl: 'LCP Core Web Vital Budget' },
        { num: '4', lbl: 'State Hierarchy Layers' },
      ],
      showcaseTitle: 'Included Framework & Performance Playbooks (6 of 14 Stacks)',
      showcaseItems: [
        { name: 'React & Next.js App Router', badge: 'RSC + Streaming', desc: 'Parallel Promise.all, leaf "use client", authenticated Zod Server Actions, dynamic chunks.' },
        { name: 'Vue 3 & Nuxt', badge: '<script setup>', desc: 'Typed composables, payload pick/transform trimming, Nitro server/api routes, Pinia.' },
        { name: 'Svelte 5 & SvelteKit', badge: 'Runes + Actions', desc: '$state/$derived runes, +page.server.ts loaders, progressive Form Actions.' },
        { name: 'Angular Standalone', badge: 'Signals + @defer', desc: 'OnPush default, @if/@for track control flow, typed Reactive Forms, HttpInterceptorFn.' },
        { name: 'Astro & Remix / RR v7', badge: '0KB JS / Loaders', desc: 'Selective island hydration (client:visible), nested parallel loaders & Web Fetch API.' },
        { name: 'Tailwind + shadcn/ui + PWA', badge: 'LCP/INP/CLS', desc: 'Owned Radix/Base UI accessible primitives, semantic CSS vars, Service Worker caching.' },
      ],
      summary: 'Production web interfaces engineered for fast Core Web Vitals, clean server/client boundaries, zero async waterfalls, composable accessible primitives, and strict TypeScript.',
      technologies: ['HTML5', 'CSS3', 'TypeScript', 'React', 'Next.js App Router', 'Vue 3', 'Nuxt', 'Angular', 'Svelte 5 / SvelteKit', 'Astro', 'Remix / React Router', 'Tailwind CSS', 'shadcn/ui & Radix', 'PWAs'],
      whatItCovers: [
        '<strong>Rendering Strategy:</strong> Picks SSG/Islands (Astro), SSR + Streaming, or CSR SPA based on traffic and SEO.',
        '<strong>Waterfall Elimination:</strong> Parallel server/client fetches, minimal RSC props, lazy heavy chunks.',
        '<strong>State Hierarchy:</strong> URL state → server cache (TanStack Query/SWR) → local state → minimal global store.',
        '<strong>Browser Platform &amp; PWAs:</strong> AbortController, IntersectionObserver, View Transitions, Web Workers, Service Workers.',
      ],
      whatAgentDelivers: [
        'Semantic HTML with zero horizontal overflow across 360px–1440px.',
        'Shared Zod validation across forms and server endpoints.',
        'Verified production bundle build and Core Web Vitals discipline.',
        'Automated accessibility checks and keyboard traversal proof.',
      ],
    },
    {
      id: 'backend',
      code: '03',
      title: 'Backend, Full-Stack & APIs',
      modules: ['backend-engineering', 'fullstack-engineering', 'api-integrations'],
      reference: 'references/technology-guides/backend-runtimes.md',
      metrics: [
        { num: '16', lbl: 'Server Runtimes & Frameworks' },
        { num: '5', lbl: 'API Protocols (REST/GQL/gRPC/WS/SSE)' },
        { num: '4', lbl: 'Auth Standards (OAuth/OIDC/JWT/CSRF)' },
        { num: 'RFC 9457', lbl: 'Uniform Error Envelope' },
      ],
      showcaseTitle: 'Server Runtimes & Integration Blueprints (6 of 16 Stacks)',
      showcaseItems: [
        { name: 'Node.js / NestJS / Fastify', badge: 'TypeScript', desc: 'Thin controllers, Zod/ValidationPipe whitelist, graceful SIGTERM, helmet & rate limits.' },
        { name: 'Cloudflare Workers & DO', badge: 'Edge Runtime', desc: 'Typed Env bindings (D1, R2, KV, Queues), Durable Objects for consistent state & rooms.' },
        { name: 'Python / FastAPI / Django', badge: 'Pydantic v2', desc: 'Separate Create/Response schemas, asyncpg, select_related N+1 defense, explicit serializers.' },
        { name: 'Go / Java Spring / Rust', badge: 'High Throughput', desc: 'Context deadlines, ProblemDetail, Axum typed extractors, compile-time sqlx, zero unwrap.' },
        { name: 'Contract-First APIs', badge: 'OpenAPI 3.1', desc: 'Cursor pagination, non-breaking versioning, GraphQL DataLoader + depth caps, gRPC.' },
        { name: 'Stripe & Webhooks', badge: 'Idempotent', desc: 'Server-computed totals, raw-body HMAC signature + timestamp replay checks, Idempotency-Key.' },
      ],
      summary: 'Contract-first APIs and resilient server applications across Node.js, Python, Go, Java, PHP, Ruby, .NET, Rust, and Edge runtimes with strict validation and object-level security.',
      technologies: ['Node.js / NestJS / Express / Fastify / Hono', 'Cloudflare Workers & Durable Objects', 'Python / FastAPI / Django / Flask', 'Go', 'Java / Spring Boot', 'PHP / Laravel', 'Ruby on Rails', '.NET', 'Rust (Axum/Actix)', 'REST / OpenAPI / GraphQL / gRPC', 'OAuth 2.0 / OIDC / JWT', 'Stripe Webhooks'],
      whatItCovers: [
        '<strong>Clean Layered Boundaries:</strong> Thin transport handlers → domain services (object-level RBAC) → parameterized repositories.',
        '<strong>Contract-First APIs:</strong> OpenAPI 3.1 schemas, RFC 9457 uniform error envelopes, cursor pagination, per-identity rate limits.',
        '<strong>Payments &amp; Webhooks:</strong> Server-side pricing, raw-body HMAC verification, replay protection, deterministic Idempotency-Key.',
        '<strong>Full-Stack Production Flows:</strong> Secure sessions, CSRF, SSE/WebSocket reconnects, presigned uploads, Redis caching, queues.',
      ],
      whatAgentDelivers: [
        'Strict edge schema validation rejecting malformed or unknown fields.',
        'Graceful SIGTERM shutdown, /healthz & /readyz probes, redacted JSON logs.',
        'Outbound HTTP adapters with explicit timeouts, jittered retries, and circuit breakers.',
        'Contract and negative authorization tests (401/403) before shipping.',
      ],
    },
    {
      id: 'databases',
      code: '04',
      title: 'Database Engineering & ORMs',
      modules: ['database-engineering', 'debugging-and-performance'],
      reference: 'references/technology-guides/databases-and-orms.md',
      metrics: [
        { num: '11', lbl: 'Databases & ORMs Covered' },
        { num: '5', lbl: 'Index Types (incl. pgvector)' },
        { num: '4-Step', lbl: 'Zero-Downtime Migration' },
        { num: 'RLS', lbl: 'Multi-Tenant Policy Hardening' },
      ],
      showcaseTitle: 'Data Stores, Indexing & ORM Patterns (6 of 11 Technologies)',
      showcaseItems: [
        { name: 'PostgreSQL & Supabase', badge: 'RLS + pgvector', desc: 'IDENTITY/UUIDv7, CONCURRENTLY indexes, indexed RLS + cached (select auth.uid()), EXPLAIN.' },
        { name: 'Neon Serverless Postgres', badge: 'Pool + Branch', desc: 'PgBouncer pooled URLs for serverless, direct URLs for migrations, isolated PR DB branches.' },
        { name: 'MySQL & SQLite', badge: 'InnoDB / WAL', desc: 'utf8mb4 strict SQL mode, keyset pagination, SQLite WAL + foreign_keys=ON + busy_timeout.' },
        { name: 'MongoDB & DynamoDB', badge: 'NoSQL / ESR', desc: 'JSON Schema validation, Equality-Sort-Range compound indexes, single-table PK/SK access.' },
        { name: 'Redis & Firebase Firestore', badge: 'TTL / Rules', desc: 'Namespaced Redis TTL keys + SCAN (no KEYS *), Emulator-tested Firestore Security Rules.' },
        { name: 'Prisma & Drizzle ORM', badge: 'Type-Safe SQL', desc: 'Explicit select narrowing, batched queries (0 N+1), git-tracked migrate deploy & expand-contract.' },
      ],
      summary: 'Data integrity enforced by the database, query tuning proven with EXPLAIN (ANALYZE, BUFFERS), Row-Level Security, and zero-downtime schema migrations.',
      technologies: ['PostgreSQL', 'Supabase (RLS, Auth, Edge)', 'Neon Serverless', 'MySQL', 'SQLite (WAL)', 'MongoDB', 'Redis', 'Firebase / Firestore', 'DynamoDB', 'Prisma', 'Drizzle ORM', 'pgvector'],
      whatItCovers: [
        '<strong>Schema Hygiene:</strong> Immutable keys (IDENTITY / UUIDv7), TIMESTAMPTZ UTC, NUMERIC currency, foreign keys, check constraints.',
        '<strong>Query Optimization:</strong> Composite B-tree order, CONCURRENTLY indexes, partial/GIN indexes, N+1 removal, keyset pagination.',
        '<strong>Multi-Tenant RLS:</strong> Indexed tenant columns + cached (select auth.uid()) in Postgres; tested Firestore Security Rules.',
        '<strong>Zero-Downtime Migrations:</strong> Expand → Backfill → Switch → Contract, serverless pooling, PITR backups & restore drills.',
      ],
      whatAgentDelivers: [
        'EXPLAIN-verified index fixes for slow SQL queries.',
        'Reversible migrations compatible with both N-1 and N app releases.',
        'Strict Prisma/Drizzle select clauses eliminating N+1 query loops.',
        'Safe Redis TTL namespaces and eviction policies.',
      ],
    },
    {
      id: 'mobile-desktop',
      code: '05',
      title: 'Mobile & Desktop Engineering',
      modules: ['mobile-engineering', 'desktop-engineering'],
      reference: 'references/technology-guides/mobile-platforms.md',
      metrics: [
        { num: '6', lbl: 'Mobile Stacks (Android/iOS/Flutter/Expo)' },
        { num: '5', lbl: 'Desktop Toolkits (Electron/Tauri/Native)' },
        { num: '60/120fps', lbl: 'Scroll & Frame Target' },
        { num: '13', lbl: 'Store & IPC Hardening Controls' },
      ],
      showcaseTitle: 'Native, Cross-Platform & Desktop Hardening Matrix',
      showcaseItems: [
        { name: 'Android (Kotlin + Compose)', badge: 'Room + WorkMgr', desc: 'UDF ViewModel + StateFlow, Baseline Profiles, R8 shrinking, Keystore, Play Billing & .aab.' },
        { name: 'iOS (Swift + SwiftUI)', badge: 'StoreKit 2', desc: '@Observable + @MainActor, SwiftData/CoreData, Keychain, PrivacyInfo.xcprivacy, Universal Links.' },
        { name: 'React Native + Expo', badge: 'EAS + Router', desc: 'File-based Expo Router, FlashList, expo-secure-store, runtimeVersion-safe EAS OTA updates.' },
        { name: 'Flutter & Dart', badge: 'go_router', desc: 'Layered UI/Domain/Data, Riverpod/Bloc, responsive LayoutBuilder, dart analyze & WidgetTester.' },
        { name: 'Electron Hardening', badge: 'Sandboxed IPC', desc: 'contextIsolation: true, sandbox: true, nodeIntegration: false, strict CSP & validated contextBridge.' },
        { name: 'Tauri v2 & Native Desktop', badge: 'Signed + Auto-Upd', desc: 'Rust capability JSON scopes, OS Keychains, macOS notarization, Authenticode & Ed25519 updates.' },
      ],
      summary: 'Offline-first native and cross-platform apps built for constrained batteries, OS lifecycle kills, hardened desktop IPC, hardware keychains, and store signing compliance.',
      technologies: ['Android (Kotlin, Compose, Room, WorkManager)', 'iOS (Swift, SwiftUI, UIKit, Core Data)', 'Flutter & Dart', 'React Native & Expo (EAS)', 'Ionic / Capacitor', 'Electron Hardening', 'Tauri v2', 'SwiftUI macOS / WinUI / Qt'],
      whatItCovers: [
        '<strong>Mobile Reliability:</strong> Offline sync queues, just-in-time permissions, Keystore/Keychain, push routing, Universal/App Links.',
        '<strong>Store Releases:</strong> Server-side StoreKit 2 / Play Billing verification, EAS runtimeVersion checks, privacy manifests.',
        '<strong>Desktop Lockdown:</strong> Electron contextIsolation/sandbox/CSP + Tauri v2 least-privilege capability scopes.',
        '<strong>Packaging &amp; Updates:</strong> macOS notarization, Windows Authenticode, Linux AppImage/deb/Flatpak, Ed25519 HTTPS auto-updates.',
      ],
      whatAgentDelivers: [
        '60/120fps virtualized lists with zero main-thread frame drops.',
        'Schema-validated desktop IPC contracts verifying sender origin.',
        'Native shortcuts, multi-monitor window clamping, and OS theme sync.',
        'Release checklists keeping signing keys completely out of git.',
      ],
    },
    {
      id: 'games',
      code: '06',
      title: 'Game Engineering (12 Engines)',
      modules: ['game-engineering', 'mobile-engineering'],
      reference: 'references/technology-guides/game-engines.md',
      metrics: [
        { num: '8+', lbl: 'Major Engines (12-Engine Synthesis)' },
        { num: '16.6ms', lbl: '60fps Frame Budget Discipline' },
        { num: '14', lbl: 'Core Game Systems & Economy' },
        { num: 'Server-Auth', lbl: 'Anti-Cheat Architecture' },
      ],
      showcaseTitle: 'Multi-Engine Architecture & Optimization Matrix',
      showcaseItems: [
        { name: 'Unity (C# 2D/3D/Mobile)', badge: 'URP / SRP', desc: 'ScriptableObject decoupling, Addressables, ASTC textures, object pooling, 0B/frame GC.Alloc.' },
        { name: 'Godot 4 (GDScript / C#)', badge: 'Scenes + Signals', desc: 'Call-down/signal-up hierarchy, _physics_process CharacterBody, Forward+/Mobile/Compat renderers.' },
        { name: 'Unreal Engine 5', badge: 'C++ + GAS', desc: 'Core math & replication in C++, Blueprint hooks, Enhanced Input, Nanite/Lumen GPU budgets.' },
        { name: 'Phaser 3 / Three.js / Babylon', badge: 'WebGL / WebGPU', desc: 'Scene architecture, InstancedMesh, Draco glTF + KTX2, explicit geometry/texture disposal.' },
        { name: 'Bevy (Rust) & Roblox (Luau)', badge: 'ECS / RemoteEvent', desc: 'Ordered FixedUpdate ECS SystemSets; server-validated Roblox RemoteEvents & DataStore locks.' },
        { name: 'Multiplayer, Saves & Anti-Cheat', badge: 'Fixed Timestep', desc: 'Authoritative hit/currency validation, client prediction, atomic checksummed saves, soak tests.' },
      ],
      summary: 'Deterministic fixed-timestep game architecture, zero-allocation hot loops, 3D rendering budgets, responsive game feel, server-authoritative multiplayer, and anti-cheat.',
      technologies: ['Unity (URP/HDRP)', 'Unreal Engine 5', 'Godot 4', 'Phaser 3', 'Three.js', 'Babylon.js', 'Bevy (Rust ECS)', 'Roblox Studio (Luau)', 'Shaders & Physics', 'Multiplayer & Anti-Cheat'],
      whatItCovers: [
        '<strong>2D &amp; 3D Core Loops:</strong> Fixed-timestep physics accumulator with render interpolation, collision masks, object pooling, damped cameras.',
        '<strong>Mobile &amp; 3D Budgets:</strong> Draw-call batching, GPU instancing, LODs, ASTC/ETC2/KTX2 textures, thermal profiling.',
        '<strong>Multiplayer &amp; Economy:</strong> Server-authoritative validation, client prediction/reconciliation, matchmaking, leaderboards, IAP.',
        '<strong>Saves &amp; QA:</strong> Versioned atomic saves with checksums, headless economy tests, and memory leak soak runs.',
      ],
      whatAgentDelivers: [
        'Engine-native patterns (Unity SRP, Godot Signals, Bevy ECS, Unreal C++).',
        'Zero-GC-allocation update loops hitting 60fps/120fps targets.',
        'Server-authoritative anti-cheat boundary for movement, hits, and currency.',
        'Accessible controls (remappable inputs, screen-shake and flash toggles).',
      ],
    },
    {
      id: 'ai-context',
      code: '07',
      title: 'AI Engineering & Context Mastery',
      modules: ['ai-engineering', 'context-engineering'],
      reference: 'references/token-and-model-guides/llm-internals-and-context-budgeting.md',
      metrics: [
        { num: '28', lbl: 'AI Disciplines (RAG/MCP/Evals)' },
        { num: '19', lbl: 'Context & Token Mechanics' },
        { num: '75–95%', lbl: 'Progressive Disclosure Savings' },
        { num: '4-Level', lbl: 'L0 → L1 → L2 → L3 Loader' },
      ],
      showcaseTitle: 'LLM Internals, Progressive Disclosure & AI Production Matrix',
      showcaseItems: [
        { name: '4-Level Skill Loader', badge: '75–95% Saved', desc: 'L0 frontmatter (~80t) → L1 router (~1.1kt) → L2 1–4 domain skills → L3 exact guide section.' },
        { name: 'Headroom & Caveman Modes', badge: 'Token Economy', desc: 'Compresses raw tool/test logs before context + optional terse output mode keeping 100% rigor.' },
        { name: 'Hybrid RAG & Vector ACLs', badge: 'Grounded', desc: 'Structure-aware chunking, dense + BM25 hybrid search, pre-retrieval tenant ACLs, citations.' },
        { name: 'MCP Servers & Tool Safety', badge: 'Least Privilege', desc: 'Strict Tools/Resources/Prompts separation, Zod arg validation, human gate for writes.' },
        { name: 'Prompt Caching & Memory', badge: '3-Tier Memory', desc: 'Byte-identical static prefix caching + working / checkpoint / external RAG compaction recovery.' },
        { name: 'Golden Evals & Cost Caps', badge: 'CI-Gated', desc: 'Live-verified provider docs (no guessed model IDs), rubric+schema evals, TTFT & spend alerts.' },
      ],
      summary: 'Production LLM systems, hybrid RAG, MCP servers, structured outputs, CI evals, plus context engineering (tokenization, degradation, Headroom compression, Caveman mode, compaction recovery).',
      technologies: ['OpenAI / Anthropic / Gemini APIs', 'Hybrid RAG & Vector DBs', 'MCP Servers & Clients', 'Tool Calling', 'Structured Outputs', 'Streaming (SSE)', 'Multi-Agent Routing', 'Evals & Observability', 'Prompt Caching', 'Quantization & Fine-Tuning'],
      whatItCovers: [
        '<strong>Volatility Discipline:</strong> Always checks live provider docs rather than guessing model IDs, context limits, or pricing.',
        '<strong>RAG &amp; MCP:</strong> Pre-retrieval tenant ACL filters, Zod structured outputs, narrow MCP tool schemas, human approval on writes.',
        '<strong>Token &amp; Attention Reality:</strong> Next-token prediction, real tokenizers vs rough heuristics, "lost-in-the-middle" defense, prefix caching.',
        '<strong>Long-Session Survival:</strong> Tool-log compression, optional concise output mode, structured checkpoints, clean subagent handoffs.',
      ],
      whatAgentDelivers: [
        'Golden eval suites running in CI before deploying prompt or model updates.',
        '75–95% lower skill context token consumption.',
        'Prompt-injection and tool-abuse defenses across every AI entry point.',
        'Traceable latency (TTFT), token accounting, and per-tenant spend ceilings.',
      ],
    },
    {
      id: 'security',
      code: '08',
      title: 'Security Engineering & Audits',
      modules: ['security-engineering', 'code-review'],
      reference: 'references/security-standards/owasp-asvs-and-ai-security.md',
      metrics: [
        { num: '24', lbl: 'OWASP, ASVS & AI Controls' },
        { num: '0', lbl: 'Third-Party Scripts Executed' },
        { num: '56', lbl: 'SHA-256 Verified Artifacts' },
        { num: 'Multi-Phase', lbl: 'Verified Audit + Variant Scan' },
      ],
      showcaseTitle: 'Defense-in-Depth Security Controls Matrix',
      showcaseItems: [
        { name: 'Access Control (IDOR/BOLA)', badge: 'Fail Closed', desc: 'Server-side object ownership checks on every read/write, RLS policies & 401/403 negative tests.' },
        { name: 'Injection & Path Defense', badge: 'Zero Shell', desc: 'Parameterized SQL, execFile arg arrays, path.resolve root containment & symlink-escape blocks.' },
        { name: 'XSS, CSRF & SSRF Guards', badge: 'Strict CSP', desc: 'HTTPS-only allowlists blocking 127.0.0.0/8, RFC 1918 & 169.254.169.254; SameSite cookies.' },
        { name: 'Crypto & Secret Hygiene', badge: 'Argon2id/GCM', desc: 'timingSafeEqual HMACs, AES-256-GCM, KMS/secret managers, zero logged/committed keys.' },
        { name: 'SAST, Variant & Supply Chain', badge: 'Semgrep/CodeQL', desc: 'Eliminate sibling bugs via variant scans, pinned Actions SHAs, npm/pip/cargo audits, 0 raw scripts.' },
        { name: 'AI & Authorized Analysis', badge: 'OWASP LLM', desc: 'Indirect prompt-injection isolation, RAG ACL filters & authorized-only artifact inspection.' },
      ],
      summary: 'Mandatory defense-in-depth security covering OWASP Top 10 & ASVS, STRIDE threat modeling, multi-phase verified audits, Semgrep/CodeQL variant analysis, supply-chain hardening, AI security, and authorized artifact inspection.',
      technologies: ['OWASP Top 10 & ASVS', 'STRIDE Threat Modeling', 'SQLi / XSS / CSRF / SSRF / IDOR Defense', 'Argon2id & AES-256-GCM', 'Semgrep / CodeQL', 'Supply-Chain Audits', 'Container & Cloud Security', 'OWASP LLM Top 10', 'Authorized Artifact Inspection'],
      whatItCovers: [
        '<strong>Multi-Phase Audits:</strong> Maps attack surface → checks boundaries → independently verifies every finding → runs variant scans.',
        '<strong>Boundary Defenses:</strong> Ownership checks, parameterized SQL, execFile arrays, canonicalized path & symlink blocks, SSRF allowlists.',
        '<strong>Supply Chain &amp; Secrets:</strong> Zero hardcoded keys, zero uninspected scripts, non-root read-only containers, dependency audits.',
        '<strong>AI &amp; Authorized Scope:</strong> Indirect prompt-injection isolation and strict written-authorization boundaries for binary inspection.',
      ],
      whatAgentDelivers: [
        'Machine-readable vulnerability findings (severity, CWE, file:line, reproducer, patch).',
        'Failing security regression test written first and verified passing after fix.',
        'Zero secret leakage in logs, errors, git commits, or public web files.',
        'Explicit human confirmation before security-sensitive changes.',
      ],
    },
    {
      id: 'qa-debug-devops',
      code: '09',
      title: 'Testing, Debugging, DevOps & Scaling',
      modules: ['testing-and-qa', 'debugging-and-performance', 'devops-and-cloud', 'deployment-and-scaling'],
      reference: 'references/deployment-guides/cloud-devops-and-scaling.md',
      metrics: [
        { num: '14', lbl: 'QA & Testing Layers' },
        { num: '9', lbl: 'Testing Tools (Vitest/Playwright/k6)' },
        { num: '15', lbl: 'DevOps & Cloud Platforms' },
        { num: '4-Phase', lbl: 'Root-Cause Debugging Loop' },
      ],
      showcaseTitle: 'QA, Observability & Production Infrastructure Matrix',
      showcaseItems: [
        { name: 'Unit & Integration Tests', badge: 'Vitest / pytest', desc: 'Deterministic <50ms unit tests + ephemeral DB/temp-sandbox integration boundaries.' },
        { name: 'Browser, Visual & A11y QA', badge: 'Playwright', desc: 'Accessible role locators (getByRole), zero sleep() waits, screenshot diffs & axe-core WCAG.' },
        { name: 'Load, Stress & Soak Tests', badge: 'k6 Thresholds', desc: 'SLO-gated P95/P99 latency & error-rate budgets across Smoke, Load, Stress & Soak runs.' },
        { name: 'Docker & Kubernetes', badge: 'Non-Root', desc: 'Multi-stage slim images, readOnlyRootFilesystem, CPU/RAM limits, liveness/readiness & PDBs.' },
        { name: 'Terraform & CI/CD OIDC', badge: 'IaC + Actions', desc: 'Encrypted locked state, PR plan gates, least-privilege permissions & OIDC cloud auth.' },
        { name: 'Zero-Downtime & DR', badge: 'Canary / PITR', desc: '5%→25%→100% canary shifts, OpenTelemetry RED/USE golden signals & tested restore drills.' },
      ],
      summary: 'Evidence-driven QA, 4-phase root-cause debugging, hardened Docker/Kubernetes/Terraform infrastructure, CI/CD, OpenTelemetry observability, and zero-downtime scaling.',
      technologies: ['Vitest / Jest / pytest / Go test', 'Playwright / Cypress / DevTools', 'k6 Load Testing / Lighthouse', 'Docker Multi-Stage', 'Kubernetes', 'Terraform / IaC', 'GitHub Actions / GitLab CI', 'Nginx / Cloudflare / AWS / GCP / Azure / Vercel', 'OpenTelemetry'],
      whatItCovers: [
        '<strong>Testing Trophy:</strong> Static typechecks → fast unit tests → real DB/sandbox integration → role-based Playwright E2E → k6 load thresholds.',
        '<strong>Root-Cause Debugging:</strong> Reproduce → isolate hypothesis → failing regression test before patch → measure before/after delta.',
        '<strong>Hardened Infrastructure:</strong> Non-root multi-stage Dockerfiles, K8s probes/PDBs, locked Terraform state, OIDC CI workflows.',
        '<strong>Zero-Downtime Releases:</strong> Canary/blue-green rollouts, feature flags, stateless autoscaling, RED/USE alerts, PITR restore drills.',
      ],
      whatAgentDelivers: [
        'Zero completion claims without fresh passing verification output.',
        'Zero flaky sleep()-based tests; isolated parallel test state.',
        'CI/CD pipelines blocking type, security, and regression errors before merge.',
        'Tested rollback plans and clear RPO/RTO recovery targets.',
      ],
    },
    {
      id: 'architecture-docs-craft',
      code: '10',
      title: 'Brain, Architecture, Review & Docs',
      modules: ['brain', 'system-architecture', 'code-review', 'documentation-engineering', 'maintenance-and-modernization', 'planning-and-requirements'],
      reference: 'references/architecture-patterns/distributed-and-clean-architecture.md',
      metrics: [
        { num: '5', lbl: 'Brain Principal-Engineer Pillars' },
        { num: '8', lbl: 'Lifecycle Phases (Understand→Ship)' },
        { num: '10', lbl: 'Multi-Agent Specialist Roles' },
        { num: '12', lbl: 'Documentation & Diagram Formats' },
      ],
      showcaseTitle: 'Principal Engineering, Multi-Agent & Modernization Matrix',
      showcaseItems: [
        { name: 'Brain 5-Lens Stress Test', badge: '20+ Yr Senior', desc: 'Evaluates 10 users, 10k users, offline, malformed input & attackers before writing code.' },
        { name: 'Persistent Brain Memory', badge: '.uacms/memory', desc: 'Recalls architectural decisions, past pitfalls & user preferences across coding sessions.' },
        { name: '10 Specialist Agent Roles', badge: 'Parallel / Fallbk', desc: 'Architect, UI/UX, Frontend, Backend, DB, AI, Security, QA, DevOps, Reviewer + single fallback.' },
        { name: 'Two-Stage Staff Reviews', badge: 'Least Code', desc: 'Spec compliance + 6-lens quality audit enforcing Ponytail simplicity & Karpathy surgical diffs.' },
        { name: 'Strangler-Fig Modernization', badge: 'Zero Big-Bang', desc: 'Codebase dependency graph → characterization tests → incremental seam migration.' },
        { name: 'Humanized Docs & Diagrams', badge: '12 Formats', desc: '5-minute READMEs, ADRs, OpenAPI, runbooks, changelogs, SVG diagrams & anti-AI prose.' },
      ],
      summary: 'End-to-end engineering leadership: Brain 20+ yr oversight, spec-driven RFCs, modular monolith & Clean/DDD design, codebase graphs, least-code reviews, strangler-fig modernization, and natural documentation.',
      technologies: ['Brain Meta-Skill', 'Human Craft (52 Tells)', 'Spec-Driven RFCs', 'ADRs', 'Modular Monolith & Microservices', 'DDD & Clean/Hexagonal', 'Codebase Graphs', 'Strangler-Fig Migrations', 'OpenAPI & Runbooks'],
      whatItCovers: [
        '<strong>System Design &amp; Graphs:</strong> Maps entry points → services → stores → APIs before editing; writes ADRs recording trade-offs.',
        '<strong>Two-Stage Staff Reviews:</strong> Spec-compliance + 6-lens quality review with least-code-that-works discipline.',
        '<strong>Safe Modernization:</strong> Characterization tests first, incremental strangler-fig seams, one-axis upgrades.',
        '<strong>Human Documentation:</strong> Verified copy-paste READMEs, Keep-a-Changelog releases, editorial SVG diagrams, zero AI buzzwords.',
      ],
      whatAgentDelivers: [
        'Testable acceptance criteria locked before scaffolding code.',
        'Minimal, readable diffs preserving validation, security, and tests.',
        'Accurate architecture diagrams and developer runbooks.',
        'Zero-downtime modernization without big-bang rewrite risk.',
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
        aria-selected="${d.id === current.id}"
        data-domain="${d.id}"
      >
        <span>${escapeHtml(d.title)}</span>
        <span class="domain-tab-code">${d.code}</span>
      </button>`
    ).join('');

    tabsEl.querySelectorAll('.domain-tab').forEach((btn) => {
      btn.addEventListener('click', () => renderDomainDeepDive(btn.getAttribute('data-domain')));
    });

    const techTags = current.technologies.map((t) => `<span class="tag tag-ref">${escapeHtml(t)}</span>`).join('');
    const moduleTags = current.modules.map((m) => `<span class="tag">skills/${escapeHtml(m)}</span>`).join('');
    const metricsHtml = `<div class="domain-metrics-row">${current.metrics
      .map((m) => `<div class="domain-metric-pill"><span class="domain-metric-num">${escapeHtml(m.num)}</span><span class="domain-metric-lbl">${escapeHtml(m.lbl)}</span></div>`)
      .join('')}</div>`;

    let showcaseHtml = '';
    if (current.showUiUxShowcase) {
      showcaseHtml = `<div class="swatch-section">
        <span class="domain-list-title">Sample Matte Non-Neon Palettes (6 of 24 WCAG 2.2 AA Palettes Included)</span>
        <div class="swatch-grid">
          ${UIUX_PALETTE_SAMPLES.map(
            (p) => `<div class="swatch-card">
              <div class="swatch-bar">${p.colors.map((hex) => `<span style="background:${hex}" title="${hex}"></span>`).join('')}</div>
              <div class="swatch-name"><span>${escapeHtml(p.name)}</span><span class="swatch-mode">${escapeHtml(p.mode)}</span></div>
            </div>`
          ).join('')}
        </div>
        <span class="domain-list-title">Sample Curated Typography Pairings (6 of 16 Pairings Included)</span>
        <div class="font-pair-grid">
          ${UIUX_FONT_SAMPLES.map(
            (f) => `<div class="font-pair-item"><strong>${escapeHtml(f.pair)}</strong><span>${escapeHtml(f.use)}</span></div>`
          ).join('')}
        </div>
      </div>`;
    } else if (current.showcaseItems) {
      showcaseHtml = `<div class="swatch-section">
        <span class="domain-list-title">${escapeHtml(current.showcaseTitle)}</span>
        <div class="spec-matrix-grid">
          ${current.showcaseItems
            .map(
              (item) => `<div class="spec-matrix-card">
                <div class="spec-matrix-head">
                  <strong>${escapeHtml(item.name)}</strong>
                  <span class="spec-matrix-badge">${escapeHtml(item.badge)}</span>
                </div>
                <span class="spec-matrix-desc">${escapeHtml(item.desc)}</span>
              </div>`
            )
            .join('')}
        </div>
      </div>`;
    }

    detailEl.innerHTML = `
      <div class="domain-detail-head">
        <h3>${escapeHtml(current.title)}</h3>
        <div class="tag-list" style="margin:0">${moduleTags}</div>
      </div>
      <p class="domain-detail-summary">${escapeHtml(current.summary)}</p>
      ${metricsHtml}
      ${showcaseHtml}
      <div class="domain-columns">
        <div>
          <span class="domain-list-title">What This Domain Covers</span>
          <ul class="domain-list">${current.whatItCovers.map((item) => `<li>${item}</li>`).join('')}</ul>
        </div>
        <div>
          <span class="domain-list-title">What Your AI Agent Delivers</span>
          <ul class="domain-list">${current.whatAgentDelivers.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
        </div>
      </div>
      <span class="domain-list-title">Technologies, Frameworks &amp; Standards</span>
      <div class="tag-list">${techTags}</div>
      <div class="domain-footer-meta">
        <span>On-demand guide: ${escapeHtml(current.reference)}</span>
        <span>Offline pure Markdown • AgentSkills v1</span>
      </div>
    `;
  }
  renderDomainDeepDive('uiux');

  // =========================================================================
  // 05 Live Router Playground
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
        if (new RegExp(`\\b${escaped}\\b`, 'i').test(lower)) score += kw.includes(' ') ? 6 : 4;
      }
      if (score > 0) scores.set(s.id, score);
    }

    const boost = (id, weight) => scores.set(id, (scores.get(id) || 0) + weight);

    if (/\b(e-?commerce|saas|full-?stack project|online store|marketplace)\b/i.test(prompt)) {
      ['brain', 'product-engineering', 'planning-and-requirements', 'system-architecture', 'ui-ux-engineering',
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
    } else if (/\b(ai tells|no neon|no ai|human craft|ai slop|humanize)\b/i.test(prompt)) {
      boost('human-craft', 16);
      boost('ui-ux-engineering', 10);
      boost('editorial-web-craft', 9);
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
    const selected = ranked.length > 0 ? ranked.slice(0, limit) : [SKILLS[0], SKILLS[1]];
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
    const skillTags = res.selected.map((s) => `<span class="tag">${escapeHtml(s.id)}</span>`).join('');
    const refTags = res.refs.map((r) => `<span class="tag tag-ref">${escapeHtml(r)}</span>`).join('');

    const phasedHtml =
      res.tier === 'T4'
        ? `<p class="field-label" style="margin-top:14px">Phased Execution (Max 4 concurrent modules)</p>
           <ul class="phase-list">
             <li><strong>Phase 1–3:</strong> Discover, Plan &amp; Architect (brain, product, requirements, architecture)</li>
             <li><strong>Phase 4–5:</strong> Design &amp; Build (UI/UX, human craft, frontend, backend, database, payments)</li>
             <li><strong>Phase 6–8:</strong> Verify, Harden, Review &amp; Ship (security, QA, deployment)</li>
           </ul>`
        : '';

    out.innerHTML = `
      <div class="router-summary-grid">
        <div class="stat-box"><span class="stat-box-label">Complexity</span><span class="stat-box-val">${escapeHtml(res.tier)} • ${escapeHtml(res.tierLabel)}</span></div>
        <div class="stat-box"><span class="stat-box-label">Active Context</span><span class="stat-box-val">~${res.activeTokens.toLocaleString('en-US')} tok</span></div>
        <div class="stat-box"><span class="stat-box-label">Monolith Cost</span><span class="stat-box-val">~${res.monolithTokens.toLocaleString('en-US')} tok</span></div>
        <div class="stat-box"><span class="stat-box-label">Tokens Saved</span><span class="stat-box-val">${res.savingsPct}% saved</span></div>
      </div>
      <span class="field-label">Routed Skill Modules (${res.selected.length})</span>
      <div class="tag-list">${skillTags}</div>
      <span class="field-label">On-Demand Reference Guides</span>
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
  // 06 Expandable 26-Skill Explorer
  // =========================================================================
  const skillsGrid = document.getElementById('skills-grid');
  const skillsSearch = document.getElementById('skills-search');
  let activeTier = 'all';
  const expandedSkills = new Set(['brain', 'human-craft', 'editorial-web-craft', 'ui-ux-engineering']);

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
        s.keywords.some((k) => k.includes(q)) ||
        s.details.some((d) => d.toLowerCase().includes(q));
      return tierMatch && queryMatch;
    });

    if (filtered.length === 0) {
      skillsGrid.innerHTML = '<p class="lead">No matching skills. Try Brain, AI tells, Palettes, Postgres, Unity, or MCP.</p>';
      return;
    }

    skillsGrid.innerHTML = filtered
      .map((s) => {
        const isOpen = expandedSkills.has(s.id);
        const installCmd = `npx universal-ai-coding install --modules ${s.id} --all-detected --yes`;
        return `
        <article class="skill-card">
          <div class="skill-card-head">
            <h3>${escapeHtml(s.name)}</h3>
            <span class="tier-pill ${s.tier === 'core' ? 'core' : ''}">${s.tier === 'optional-heavy' ? 'specialized' : s.tier}</span>
          </div>
          <p>${escapeHtml(s.summary)}</p>
          <div class="skill-covers">
            ${s.keywords.slice(0, 6).map((k) => `<span class="skill-chip">${escapeHtml(k)}</span>`).join('')}
          </div>
          ${
            isOpen
              ? `<div class="skill-details-box">
                  <span class="domain-list-title" style="margin-bottom:4px">Exact Coverage</span>
                  <ul>${s.details.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
                  <div class="skill-cmd-row">
                    <span>${escapeHtml(installCmd)}</span>
                    <button type="button" class="copy-btn" data-copy-skill="${escapeHtml(installCmd)}">Copy</button>
                  </div>
                </div>`
              : ''
          }
          <div class="skill-meta">
            <span>skills/${escapeHtml(s.id)} • ~${s.tokens} tok</span>
            <button type="button" class="skill-expand-btn" data-toggle-skill="${escapeHtml(s.id)}" aria-expanded="${isOpen}">
              ${isOpen ? 'Hide Details' : 'View Details'}
            </button>
          </div>
        </article>`;
      })
      .join('');

    skillsGrid.querySelectorAll('[data-toggle-skill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-toggle-skill');
        if (!id) return;
        if (expandedSkills.has(id)) expandedSkills.delete(id);
        else expandedSkills.add(id);
        renderSkills();
      });
    });

    skillsGrid.querySelectorAll('[data-copy-skill]').forEach((btn) => {
      bindCopy(btn, () => btn.getAttribute('data-copy-skill') || '');
    });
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
  // 07 14-Agent Compatibility Table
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

  // =========================================================================
  // 08 Interactive Terminal Command & Dynamic Install-Time Builder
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
    const filesCount = (presetInfo.count + 26) * targetCount;
    const diskKb = presetInfo.kb * targetCount;
    const estMs = Math.round(150 + filesCount * 8 + diskKb * 0.4);
    const estLabel = estMs < 1000 ? '< 1 second' : `~${Math.ceil(estMs / 1000)} seconds`;

    builderCommand.textContent = cmd;
    builderStats.innerHTML = `
      <div><dt>Skills Enabled</dt><dd>${presetInfo.count} / 26</dd></div>
      <div><dt>Deduplicated Targets</dt><dd>${targetCount} dir${targetCount === 1 ? '' : 's'}</dd></div>
      <div><dt>Estimated Size</dt><dd>~${diskKb} KB (${filesCount} files)</dd></div>
      <div><dt>Estimated Install Time</dt><dd>${estLabel}</dd></div>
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
  bindCopy(builderCopy, () => builderCommand?.textContent || '');
})();
