import fs from 'node:fs';
import path from 'node:path';
import {
  AgentRegistrySchema,
  SkillCatalogSchema,
  type AgentDefinition,
  type AgentRegistry,
  type SkillCatalog,
  type SkillModule,
} from './types.js';
import { getPackageRoot } from './platform.js';

export function loadAgentRegistry(packageRoot?: string): AgentRegistry {
  const root = getPackageRoot(packageRoot);
  const registryPath = path.join(root, 'agents', 'agent-registry.json');
  const raw = JSON.parse(fs.readFileSync(registryPath, 'utf8'));
  return AgentRegistrySchema.parse(raw);
}

export function loadSkillCatalog(packageRoot?: string): SkillCatalog {
  const root = getPackageRoot(packageRoot);
  const catalogPath = path.join(root, 'skills', 'catalog.json');
  const raw = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  return SkillCatalogSchema.parse(raw);
}

export function loadPackageVersion(packageRoot?: string): string {
  const root = getPackageRoot(packageRoot);
  const pkgPath = path.join(root, 'package.json');
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8')) as { version?: string };
  return pkg.version || '1.0.0';
}

export function getAgentById(id: string, registry?: AgentRegistry): AgentDefinition | undefined {
  const reg = registry ?? loadAgentRegistry();
  return reg.agents.find((a) => a.id === id);
}

export function getVerifiedAgents(registry?: AgentRegistry): AgentDefinition[] {
  const reg = registry ?? loadAgentRegistry();
  return reg.agents.filter((a) => a.supportLevel === 'verified');
}

export function getExperimentalAgents(registry?: AgentRegistry): AgentDefinition[] {
  const reg = registry ?? loadAgentRegistry();
  return reg.agents.filter((a) => a.supportLevel === 'experimental');
}

export interface SkillPreset {
  id: string;
  name: string;
  description: string;
  moduleIds: string[];
}

export function getSkillPresets(catalog: SkillCatalog): SkillPreset[] {
  const allIds = catalog.modules.map((m) => m.id);
  const coreIds = catalog.modules.filter((m) => m.tier === 'core').map((m) => m.id);

  return [
    {
      id: 'complete',
      name: 'Complete UACMS Library (Recommended)',
      description: `All ${allIds.length} engineering modules across web, mobile, desktop, games, backend, DB, AI, security, QA, DevOps, and context engineering`,
      moduleIds: allIds,
    },
    {
      id: 'fullstack-web',
      name: 'Full-Stack Web & SaaS',
      description: 'Core engineering + frontend, backend, full-stack, UI/UX, APIs, databases, accessibility, DevOps, deployment, docs',
      moduleIds: Array.from(
        new Set([
          ...coreIds,
          'editorial-web-craft',
          'frontend-engineering',
          'backend-engineering',
          'fullstack-engineering',
          'ui-ux-engineering',
          'api-integrations',
          'database-engineering',
          'accessibility',
          'devops-and-cloud',
          'deployment-and-scaling',
          'documentation-engineering',
          'maintenance-and-modernization',
        ])
      ),
    },
    {
      id: 'mobile-backend',
      name: 'Mobile + Backend & APIs',
      description: 'Core engineering + mobile (Android/iOS/Flutter/Expo), UI/UX, backend, APIs, databases, accessibility, deployment',
      moduleIds: Array.from(
        new Set([
          ...coreIds,
          'mobile-engineering',
          'ui-ux-engineering',
          'backend-engineering',
          'api-integrations',
          'database-engineering',
          'accessibility',
          'deployment-and-scaling',
        ])
      ),
    },
    {
      id: 'game-dev',
      name: 'Game Development (2D/3D & Mobile)',
      description: 'Core engineering + game engineering (12 engines), mobile optimization, UI/UX, APIs/multiplayer, deployment',
      moduleIds: Array.from(
        new Set([
          ...coreIds,
          'game-engineering',
          'mobile-engineering',
          'ui-ux-engineering',
          'api-integrations',
          'deployment-and-scaling',
        ])
      ),
    },
    {
      id: 'ai-security',
      name: 'AI Engineering, Context & Security',
      description: 'Core engineering + AI/RAG/MCP, backend, APIs, databases, DevOps, documentation',
      moduleIds: Array.from(
        new Set([
          ...coreIds,
          'ai-engineering',
          'backend-engineering',
          'api-integrations',
          'database-engineering',
          'devops-and-cloud',
          'documentation-engineering',
        ])
      ),
    },
    {
      id: 'core-only',
      name: 'Core Engineering Essentials (Lightweight)',
      description: 'Brain, Human Craft, Visual Bug-Hunter QA, Skill Authoring, Git Workflow, Browser Testing, Subagent Orchestration, Requirements Grilling + 8 core disciplines (16 core skills)',
      moduleIds: coreIds,
    },
  ];
}

export function resolveSelectedModules(
  requestedIds: string[] | undefined,
  catalog: SkillCatalog
): SkillModule[] {
  if (!requestedIds || requestedIds.length === 0) {
    return catalog.modules.filter((m) => m.defaultEnabled);
  }
  const map = new Map(catalog.modules.map((m) => [m.id, m]));
  const selected: SkillModule[] = [];
  const seen = new Set<string>();
  for (const id of requestedIds) {
    const mod = map.get(id);
    if (!mod) {
      throw new Error(`Unknown UACMS skill module: "${id}"`);
    }
    if (!seen.has(mod.id)) {
      seen.add(mod.id);
      selected.push(mod);
    }
  }
  return selected;
}
