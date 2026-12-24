import { describe, expect, it } from 'vitest';
import {
  getExperimentalAgents,
  getSkillPresets,
  getVerifiedAgents,
  loadAgentRegistry,
  loadSkillCatalog,
} from '../../installer/compatibility.js';
import { validateSkillsRepository } from '../../scripts/validate-skills.js';

describe('Agent compatibility registry and skill catalog validation', () => {
  it('defines all required AI coding agents and clearly distinguishes verified vs experimental support', () => {
    const registry = loadAgentRegistry();
    const ids = registry.agents.map((a) => a.id);

    const requiredAgents = [
      'claude-code',
      'antigravity',
      'cursor',
      'codex',
      'gemini-cli',
      'github-copilot',
      'opencode',
      'windsurf',
      'cline',
      'roo',
      'continue',
      'universal',
    ];
    for (const id of requiredAgents) {
      expect(ids).toContain(id);
    }

    expect(getVerifiedAgents(registry).length).toBeGreaterThanOrEqual(10);
    expect(getExperimentalAgents(registry).length).toBeGreaterThanOrEqual(1);
  });

  it('validates all 24 modular domain skills (including brain) + root SKILL.md against AgentSkills v1 spec', () => {
    const catalog = loadSkillCatalog();
    expect(catalog.modules).toHaveLength(24);
    expect(catalog.modules[0]?.id).toBe('brain');
    expect(getSkillPresets(catalog).length).toBeGreaterThanOrEqual(5);

    const validation = validateSkillsRepository();
    expect(validation.errors).toEqual([]);
    expect(validation.valid).toBe(true);
    expect(validation.checkedSkills).toBe(25);
  });
});
