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

  it('validates all 32 modular domain skills (including brain, human-craft, visual-readability-qa, editorial-web-craft, and 5 workflow/eval skills) + root SKILL.md', () => {
    const catalog = loadSkillCatalog();
    expect(catalog.modules).toHaveLength(32);
    expect(catalog.modules[0]?.id).toBe('brain');
    expect(catalog.modules[1]?.id).toBe('human-craft');
    expect(catalog.modules[2]?.id).toBe('visual-readability-qa');
    expect(catalog.modules[3]?.id).toBe('editorial-web-craft');
    const ids = catalog.modules.map((m) => m.id);
    expect(ids).toContain('skill-authoring');
    expect(ids).toContain('git-workflow');
    expect(ids).toContain('browser-testing');
    expect(ids).toContain('subagent-orchestration');
    expect(ids).toContain('requirements-grilling');
    expect(getSkillPresets(catalog).length).toBeGreaterThanOrEqual(5);

    const validation = validateSkillsRepository();
    expect(validation.errors).toEqual([]);
    expect(validation.valid).toBe(true);
    expect(validation.checkedSkills).toBe(33);
  });
});
