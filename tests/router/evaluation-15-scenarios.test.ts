import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { routeTask } from '../../installer/router.js';
import { getPackageRoot } from '../../installer/platform.js';

const ROOT = getPackageRoot();

interface EvalScenario {
  id: number;
  prompt: string;
  requiredModules: string[];
  requiredReference?: string;
  expectedTier?: string;
  maxActiveTokens: number;
}

/**
 * Automated Evaluation Framework — all 15 Section 12 benchmark scenarios.
 * Guards against routing regressions, broken reference links, and token bloat.
 */
const EVALUATION_SCENARIOS: EvalScenario[] = [
  {
    id: 1,
    prompt: 'Build a Next.js website',
    requiredModules: ['frontend-engineering', 'ui-ux-engineering'],
    requiredReference: 'references/technology-guides/web-frameworks.md',
    maxActiveTokens: 5500,
  },
  {
    id: 2,
    prompt: 'Create a NestJS API',
    requiredModules: ['backend-engineering', 'api-integrations'],
    requiredReference: 'references/technology-guides/backend-runtimes.md',
    maxActiveTokens: 5500,
  },
  {
    id: 3,
    prompt: 'Integrate PostgreSQL',
    requiredModules: ['database-engineering'],
    requiredReference: 'references/technology-guides/databases-and-orms.md',
    maxActiveTokens: 5000,
  },
  {
    id: 4,
    prompt: 'Create an Android application',
    requiredModules: ['mobile-engineering'],
    requiredReference: 'references/technology-guides/mobile-platforms.md',
    maxActiveTokens: 5000,
  },
  {
    id: 5,
    prompt: 'Build a Flutter application',
    requiredModules: ['mobile-engineering'],
    requiredReference: 'references/technology-guides/mobile-platforms.md',
    maxActiveTokens: 5000,
  },
  {
    id: 6,
    prompt: 'Develop a Unity 3D game',
    requiredModules: ['game-engineering'],
    requiredReference: 'references/technology-guides/game-engines.md',
    maxActiveTokens: 5000,
  },
  {
    id: 7,
    prompt: 'Build a RAG application',
    requiredModules: ['ai-engineering', 'context-engineering'],
    requiredReference: 'references/token-and-model-guides/llm-internals-and-context-budgeting.md',
    maxActiveTokens: 5500,
  },
  {
    id: 8,
    prompt: 'Integrate an MCP server',
    requiredModules: ['ai-engineering'],
    requiredReference: 'references/token-and-model-guides/llm-internals-and-context-budgeting.md',
    maxActiveTokens: 5500,
  },
  {
    id: 9,
    prompt: 'Audit an insecure API',
    requiredModules: ['security-engineering', 'backend-engineering', 'api-integrations'],
    requiredReference: 'references/security-standards/owasp-asvs-and-ai-security.md',
    expectedTier: 'T5',
    maxActiveTokens: 6000,
  },
  {
    id: 10,
    prompt: 'Debug a production-style error',
    requiredModules: ['debugging-and-performance', 'testing-and-qa'],
    expectedTier: 'T5',
    maxActiveTokens: 6000,
  },
  {
    id: 11,
    prompt: 'Optimize a slow database query',
    requiredModules: ['database-engineering', 'debugging-and-performance'],
    requiredReference: 'references/technology-guides/databases-and-orms.md',
    maxActiveTokens: 5500,
  },
  {
    id: 12,
    prompt: 'Configure Docker and CI/CD',
    requiredModules: ['devops-and-cloud', 'deployment-and-scaling'],
    requiredReference: 'references/deployment-guides/cloud-devops-and-scaling.md',
    maxActiveTokens: 5500,
  },
  {
    id: 13,
    prompt: 'Design an accessible responsive interface',
    requiredModules: ['ui-ux-engineering', 'accessibility'],
    maxActiveTokens: 5500,
  },
  {
    id: 14,
    prompt: 'Handle a long-context development task',
    requiredModules: ['context-engineering'],
    requiredReference: 'references/token-and-model-guides/llm-internals-and-context-budgeting.md',
    maxActiveTokens: 5000,
  },
  {
    id: 15,
    prompt: 'Execute a full-stack project lifecycle',
    requiredModules: [
      'planning-and-requirements',
      'system-architecture',
      'fullstack-engineering',
      'security-engineering',
      'testing-and-qa',
      'deployment-and-scaling',
    ],
    expectedTier: 'T4',
    maxActiveTokens: 5500, // Phased loading keeps concurrent active budget compact!
  },
];

describe('Automated 15-Scenario UACMS Evaluation Framework', () => {
  for (const scenario of EVALUATION_SCENARIOS) {
    it(`Scenario ${scenario.id}: "${scenario.prompt}"`, () => {
      const result = routeTask(scenario.prompt);
      const moduleIds = result.modules.map((m) => m.id);

      for (const reqMod of scenario.requiredModules) {
        expect(moduleIds, `Missing expected module "${reqMod}"`).toContain(reqMod);
        const skillPath = path.join(ROOT, 'skills', reqMod, 'SKILL.md');
        expect(fs.existsSync(skillPath), `Missing on-disk skill file ${skillPath}`).toBe(true);
      }

      if (scenario.requiredReference) {
        expect(result.references).toContain(scenario.requiredReference);
        expect(fs.existsSync(path.join(ROOT, scenario.requiredReference))).toBe(true);
      }

      if (scenario.expectedTier) {
        expect(result.tier).toBe(scenario.expectedTier);
      }

      expect(result.estimatedSkillTokens).toBeLessThanOrEqual(scenario.maxActiveTokens);
      expect(result.tokenSavingsPercent).toBeGreaterThanOrEqual(75);
    });
  }
});
