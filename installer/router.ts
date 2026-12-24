import type { RoutingResult, SkillCatalog, SkillModule, TaskTier } from './types.js';
import { loadSkillCatalog } from './compatibility.js';

interface RouteRule {
  pattern: RegExp;
  boostModules: Array<{ id: string; weight: number }>;
  forceTier?: TaskTier;
  roles?: string[];
}

const DOMAIN_RULES: RouteRule[] = [
  {
    pattern: /\b(e-?commerce|online store|marketplace|saas platform|full-?stack project lifecycle|full-?stack app|complete web application)\b/i,
    boostModules: [
      { id: 'product-engineering', weight: 10 },
      { id: 'planning-and-requirements', weight: 10 },
      { id: 'system-architecture', weight: 9 },
      { id: 'ui-ux-engineering', weight: 10 },
      { id: 'frontend-engineering', weight: 10 },
      { id: 'backend-engineering', weight: 10 },
      { id: 'fullstack-engineering', weight: 10 },
      { id: 'database-engineering', weight: 10 },
      { id: 'api-integrations', weight: 9 },
      { id: 'security-engineering', weight: 10 },
      { id: 'testing-and-qa', weight: 9 },
      { id: 'deployment-and-scaling', weight: 9 },
    ],
    forceTier: 'T4',
    roles: [
      'Principal Architect',
      'UI/UX Designer',
      'Frontend Engineer',
      'Backend Engineer',
      'Database Engineer',
      'Security Engineer',
      'QA Engineer',
      'DevOps Engineer',
    ],
  },
  {
    pattern: /\b(vulnerabilit|insecure|security audit|pentest|threat model|owasp|sqli|sql injection|xss|csrf|ssrf|idor|auth bypass|cve|hardening)\b/i,
    boostModules: [
      { id: 'security-engineering', weight: 14 },
      { id: 'code-review', weight: 7 },
      { id: 'testing-and-qa', weight: 7 },
    ],
    forceTier: 'T5',
    roles: ['Security Engineer', 'Backend Engineer', 'Code Reviewer'],
  },
  {
    pattern: /\b(production[- ]style error|production error|outage|incident|crash|memory leak|deadlock|stack trace|debug|flaky)\b/i,
    boostModules: [
      { id: 'debugging-and-performance', weight: 14 },
      { id: 'testing-and-qa', weight: 8 },
    ],
    forceTier: 'T5',
    roles: ['Backend Engineer', 'QA Engineer'],
  },
  {
    pattern: /\b(slow (?:database |sql )?query|query optimization|n\+1|explain analyze|index(?:ing)?|database performance)\b/i,
    boostModules: [
      { id: 'database-engineering', weight: 14 },
      { id: 'debugging-and-performance', weight: 12 },
    ],
    roles: ['Database Engineer'],
  },
  {
    pattern: /\b(next\.?js|react|vue|nuxt|angular|svelte|sveltekit|astro|remix|tailwind|shadcn|website|landing page|frontend|pwa)\b/i,
    boostModules: [
      { id: 'frontend-engineering', weight: 12 },
      { id: 'ui-ux-engineering', weight: 9 },
      { id: 'accessibility', weight: 6 },
    ],
    roles: ['Frontend Engineer', 'UI/UX Designer'],
  },
  {
    pattern: /\b(nestjs|express|fastify|fastapi|django|flask|spring boot|laravel|rails|axum|actix|rest api|graphql|grpc|backend|api)\b/i,
    boostModules: [
      { id: 'backend-engineering', weight: 12 },
      { id: 'api-integrations', weight: 10 },
      { id: 'security-engineering', weight: 6 },
    ],
    roles: ['Backend Engineer'],
  },
  {
    pattern: /\b(postgres|postgresql|mysql|sqlite|mongodb|redis|supabase|neon|firebase|firestore|dynamodb|prisma|drizzle|database|migration|schema)\b/i,
    boostModules: [
      { id: 'database-engineering', weight: 13 },
      { id: 'backend-engineering', weight: 5 },
    ],
    roles: ['Database Engineer'],
  },
  {
    pattern: /\b(android|kotlin|jetpack compose|ios|swift|swiftui|flutter|dart|react native|expo|capacitor|ionic|mobile app|mobile game)\b/i,
    boostModules: [
      { id: 'mobile-engineering', weight: 14 },
      { id: 'testing-and-qa', weight: 6 },
    ],
    roles: ['Frontend Engineer', 'QA Engineer'],
  },
  {
    pattern: /\b(electron|tauri|desktop app|winui|qt|macos app)\b/i,
    boostModules: [
      { id: 'desktop-engineering', weight: 14 },
      { id: 'security-engineering', weight: 6 },
    ],
    roles: ['Frontend Engineer', 'Security Engineer'],
  },
  {
    pattern: /\b(unity|unreal|godot|phaser|three\.?js|babylon|bevy|roblox|3d game|2d game|game loop|shader|multiplayer game|anti-cheat)\b/i,
    boostModules: [
      { id: 'game-engineering', weight: 15 },
      { id: 'testing-and-qa', weight: 6 },
    ],
    roles: ['Principal Architect', 'QA Engineer'],
  },
  {
    pattern: /\b(rag|mcp|model context protocol|llm|ai assistant|chatbot|embeddings?|vector db|agent|tool calling|fine-?tuning|evals?)\b/i,
    boostModules: [
      { id: 'ai-engineering', weight: 14 },
      { id: 'context-engineering', weight: 10 },
      { id: 'security-engineering', weight: 6 },
    ],
    roles: ['AI Engineer', 'Backend Engineer', 'Security Engineer'],
  },
  {
    pattern: /\b(long[- ]context|context window|token(?:s|ization| budget)?|compaction|compression|prompt caching|checkpoint|handoff|caveman|headroom)\b/i,
    boostModules: [
      { id: 'context-engineering', weight: 15 },
    ],
    roles: ['AI Engineer'],
  },
  {
    pattern: /\b(docker|kubernetes|k8s|terraform|ci\/?cd|github actions|gitlab ci|nginx|aws|azure|gcp|cloudflare|vercel|devops|observability|monitoring)\b/i,
    boostModules: [
      { id: 'devops-and-cloud', weight: 14 },
      { id: 'deployment-and-scaling', weight: 10 },
    ],
    roles: ['DevOps Engineer'],
  },
  {
    pattern: /\b(accessible|accessibility|wcag|a11y|screen reader|keyboard navigation|responsive interface|design system|ux audit|redesign|ui\/ux)\b/i,
    boostModules: [
      { id: 'ui-ux-engineering', weight: 12 },
      { id: 'accessibility', weight: 12 },
      { id: 'frontend-engineering', weight: 7 },
    ],
    roles: ['UI/UX Designer', 'Frontend Engineer'],
  },
  {
    pattern: /\b(nav ?bar|navigation bar|header layout|mobile menu|text not visible|font size|readability|visual qa|contrast check|viewport qa|text overflow|overlapping text|collision|bug hunter|broken layout)\b/i,
    boostModules: [
      { id: 'visual-readability-qa', weight: 16 },
      { id: 'ui-ux-engineering', weight: 8 },
      { id: 'accessibility', weight: 8 },
    ],
    roles: ['UI/UX Designer', 'Frontend Engineer', 'QA Engineer'],
  },
  {
    pattern: /\b(refactor|moderniz|legacy|strangler|tech(?:nical)? debt|upgrade dependencies)\b/i,
    boostModules: [
      { id: 'maintenance-and-modernization', weight: 13 },
      { id: 'system-architecture', weight: 7 },
      { id: 'testing-and-qa', weight: 7 },
    ],
    roles: ['Principal Architect', 'Code Reviewer'],
  },
  {
    pattern: /\b(readme|changelog|openapi|documentation|runbook|adr|diagram|slides|humanize)\b/i,
    boostModules: [
      { id: 'documentation-engineering', weight: 12 },
    ],
    roles: ['Principal Architect'],
  },
  {
    pattern: /\b(write a skill|create a skill|skill\.md|skill authoring|trigger eval|agentskills)\b/i,
    boostModules: [
      { id: 'skill-authoring', weight: 16 },
      { id: 'testing-and-qa', weight: 6 },
    ],
    roles: ['Principal Architect', 'QA Engineer'],
  },
  {
    pattern: /\b(git worktree|worktrees?|rebase|merge conflict|pull request|receiving code review|finish branch)\b/i,
    boostModules: [
      { id: 'git-workflow', weight: 15 },
      { id: 'code-review', weight: 8 },
    ],
    roles: ['Code Reviewer'],
  },
  {
    pattern: /\b(playwright|cypress|browser automation|webapp testing|browser test|hydration error|console error|flaky e2e)\b/i,
    boostModules: [
      { id: 'browser-testing', weight: 16 },
      { id: 'testing-and-qa', weight: 8 },
    ],
    roles: ['QA Engineer', 'Frontend Engineer'],
  },
  {
    pattern: /\b(subagent|parallel agents|multi-?agent|agent team|swarm|handoff brief|delegate tasks)\b/i,
    boostModules: [
      { id: 'subagent-orchestration', weight: 16 },
      { id: 'context-engineering', weight: 8 },
    ],
    roles: ['Principal Architect'],
  },
  {
    pattern: /\b(grill|grilling|domain model|state machine|invariants|clarify requirements|ambiguous spec)\b/i,
    boostModules: [
      { id: 'requirements-grilling', weight: 16 },
      { id: 'planning-and-requirements', weight: 8 },
    ],
    roles: ['Principal Architect'],
  },
];

const TIER_LABELS: Record<TaskTier, string> = {
  T1: 'Trivial',
  T2: 'Focused Single-Domain',
  T3: 'Multi-Domain Feature',
  T4: 'Full Lifecycle / System Build',
  T5: 'Incident / Security Remediation',
};

const TIER_LIMITS: Record<TaskTier, number> = {
  T1: 1,
  T2: 3,
  T3: 4,
  T4: 12, // Phased execution (2-4 loaded per phase)
  T5: 5,
};

export interface RouteOptions {
  catalog?: SkillCatalog;
  enabledModuleIds?: string[];
  packageRoot?: string;
}

/**
 * Estimate token count using a calibrated code/markdown heuristic (~3.5 chars/token).
 * Clearly documented as a heuristic; production AI apps must use provider tokenizers.
 */
export function estimateTokensHeuristic(text: string): number {
  if (!text) return 0;
  return Math.ceil(text.length / 3.5);
}

/**
 * Deterministic, fast master skill router implementing Section 7 & Section 11 progressive disclosure.
 */
export function routeTask(prompt: string, options: RouteOptions = {}): RoutingResult {
  const catalog = options.catalog ?? loadSkillCatalog(options.packageRoot);
  const availableModules = options.enabledModuleIds
    ? catalog.modules.filter((m) => options.enabledModuleIds!.includes(m.id))
    : catalog.modules;

  const lower = prompt.toLowerCase();
  const scores = new Map<string, number>();
  const roleSet = new Set<string>();
  let forcedTier: TaskTier | null = null;

  for (const mod of availableModules) {
    let score = 0;
    for (const kw of mod.keywords) {
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`\\b${escaped}\\b`, 'i');
      if (regex.test(lower)) {
        score += kw.includes(' ') ? 6 : 4;
      }
    }
    if (score > 0) {
      scores.set(mod.id, score);
    }
  }

  for (const rule of DOMAIN_RULES) {
    if (rule.pattern.test(prompt)) {
      for (const boost of rule.boostModules) {
        if (availableModules.some((m) => m.id === boost.id)) {
          scores.set(boost.id, (scores.get(boost.id) ?? 0) + boost.weight);
        }
      }
      if (rule.forceTier) {
        if (!forcedTier || rule.forceTier === 'T5' || (rule.forceTier === 'T4' && forcedTier !== 'T5')) {
          forcedTier = rule.forceTier;
        }
      }
      for (const role of rule.roles ?? []) {
        roleSet.add(role);
      }
    }
  }

  // Classify tier if not explicitly forced
  const strongMatches = [...scores.entries()].filter(([, s]) => s >= 8);
  let tier: TaskTier = forcedTier ?? 'T2';
  if (!forcedTier) {
    if (/\b(typo|rename variable|fix comment|one-?line|small tweak)\b/i.test(prompt)) {
      tier = 'T1';
    } else if (strongMatches.length >= 4) {
      tier = 'T4';
    } else if (strongMatches.length >= 2) {
      tier = 'T3';
    } else {
      tier = 'T2';
    }
  }

  // Sort matched modules by score descending
  const ranked = [...scores.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => availableModules.find((m) => m.id === id)!)
    .filter(Boolean);

  // Fallback to planning + code-review if completely generic prompt
  const selected =
    ranked.length > 0
      ? ranked.slice(0, TIER_LIMITS[tier])
      : availableModules
          .filter((m) => m.id === 'planning-and-requirements' || m.id === 'code-review')
          .slice(0, 2);

  // Build phased plan for T4 so concurrent context NEVER exceeds 4 domain modules
  let phasedPlan: Array<{ phase: string; modules: string[] }> | undefined;
  if (tier === 'T4' && selected.length > 4) {
    const ids = new Set(selected.map((m) => m.id));
    const phaseA = ['product-engineering', 'planning-and-requirements', 'system-architecture'].filter((id) =>
      ids.has(id)
    );
    const phaseB = [
      'ui-ux-engineering',
      'frontend-engineering',
      'backend-engineering',
      'fullstack-engineering',
      'database-engineering',
      'api-integrations',
      'mobile-engineering',
      'desktop-engineering',
      'game-engineering',
      'ai-engineering',
      'context-engineering',
    ].filter((id) => ids.has(id));
    const phaseC = [
      'security-engineering',
      'accessibility',
      'testing-and-qa',
      'debugging-and-performance',
      'devops-and-cloud',
      'deployment-and-scaling',
      'code-review',
      'documentation-engineering',
      'maintenance-and-modernization',
    ].filter((id) => ids.has(id));

    phasedPlan = [
      ...(phaseA.length ? [{ phase: 'Phase 1-3: Discover, Plan & Architect', modules: phaseA }] : []),
      ...(phaseB.length ? [{ phase: 'Phase 4-5: Design & Build (load 2-4 per slice)', modules: phaseB }] : []),
      ...(phaseC.length ? [{ phase: 'Phase 6-8: Verify, Harden, Review & Ship', modules: phaseC }] : []),
    ];
  }

  // Deduplicated references for only the selected modules (capped at 3 for non-phased tasks)
  const refSet = new Set<string>();
  for (const mod of selected) {
    for (const ref of mod.references) {
      refSet.add(ref);
    }
  }
  const references = [...refSet].slice(0, tier === 'T4' ? 4 : 3);

  // Token accounting (progressive disclosure vs loading entire 23-module monolith + all L3 guides)
  const routerTokens = 1100;
  const activeModulesForBudget = tier === 'T4' ? selected.slice(0, 4) : selected;
  const estimatedSkillTokens =
    routerTokens + activeModulesForBudget.reduce((sum, m) => sum + m.estimatedTokens, 0);
  const estimatedMonolithTokens =
    routerTokens + catalog.modules.reduce((sum, m) => sum + m.estimatedTokens, 0) + 18000;
  const tokenSavingsPercent = Math.max(
    0,
    Math.round(((estimatedMonolithTokens - estimatedSkillTokens) / estimatedMonolithTokens) * 100)
  );

  return {
    prompt,
    tier,
    tierLabel: TIER_LABELS[tier],
    modules: selected,
    references,
    estimatedSkillTokens,
    estimatedMonolithTokens,
    tokenSavingsPercent,
    multiAgentRecommended: tier === 'T4' || (tier === 'T3' && selected.length >= 3),
    recommendedRoles: roleSet.size > 0 ? [...roleSet] : ['Single Full-Stack Agent'],
    phasedPlan,
  };
}
