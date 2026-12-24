import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  createInstallPlan,
  estimateInstallTiming,
  executeInstall,
  formatDuration,
} from '../../installer/install.js';
import { executeUninstall } from '../../installer/uninstall.js';

const tempDirs: string[] = [];

function makeTempDir(prefix: string): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()!;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

describe('install and uninstall workflows', () => {
  it('supports dry-run without writing any files to disk', () => {
    const cwd = makeTempDir('uacms-dry-proj-');
    const homeDir = makeTempDir('uacms-dry-home-');

    const res = executeInstall({
      cwd,
      homeDir,
      scope: 'project',
      agentIds: ['claude-code', 'antigravity', 'cursor'],
      moduleIds: ['frontend-engineering', 'security-engineering'],
      dryRun: true,
    });

    expect(res.dryRun).toBe(true);
    expect(res.filesWritten).toBe(0);
    expect(res.succeededAgents).toEqual(['claude-code', 'antigravity', 'cursor']);
    expect(fs.readdirSync(cwd)).toHaveLength(0);
  });

  it('deduplicates shared .agents/skills targets, installs selected modules only, preserves user files, and uninstalls cleanly', () => {
    const cwd = makeTempDir('uacms-multi-proj-');
    const homeDir = makeTempDir('uacms-multi-home-');

    // Pre-existing user copilot instructions that MUST NOT be clobbered
    const copilotFile = path.join(cwd, '.github', 'copilot-instructions.md');
    fs.mkdirSync(path.dirname(copilotFile), { recursive: true });
    fs.writeFileSync(copilotFile, '# My Team Rules\nAlways use strict TypeScript.\n');

    const selectedModules = ['frontend-engineering', 'backend-engineering', 'security-engineering'];
    const res = executeInstall({
      cwd,
      homeDir,
      scope: 'project',
      agentIds: ['claude-code', 'antigravity', 'cursor', 'github-copilot'],
      moduleIds: selectedModules,
      installCompanionRules: true,
    });

    expect(res.failedInstallations).toHaveLength(0);
    expect(res.rolledBack).toBe(false);
    // claude-code -> .claude/skills/uacms; antigravity+cursor+github-copilot -> deduplicated .agents/skills/uacms
    expect(res.succeededTargets).toHaveLength(2);
    expect(fs.existsSync(path.join(cwd, '.claude', 'skills', 'uacms', 'SKILL.md'))).toBe(true);
    expect(fs.existsSync(path.join(cwd, '.agents', 'skills', 'uacms', 'SKILL.md'))).toBe(true);

    // Only selected modules installed
    expect(
      fs.existsSync(path.join(cwd, '.agents', 'skills', 'uacms', 'skills', 'frontend-engineering', 'SKILL.md'))
    ).toBe(true);
    expect(
      fs.existsSync(path.join(cwd, '.agents', 'skills', 'uacms', 'skills', 'game-engineering', 'SKILL.md'))
    ).toBe(false);

    // Cursor MDC companion created + Copilot managed block appended without touching team rules
    expect(fs.existsSync(path.join(cwd, '.cursor', 'rules', 'uacms.mdc'))).toBe(true);
    const updatedCopilot = fs.readFileSync(copilotFile, 'utf8');
    expect(updatedCopilot).toContain('# My Team Rules');
    expect(updatedCopilot).toContain('<!-- UACMS:START');

    // User drops a custom note inside skill dir
    const userNote = path.join(cwd, '.agents', 'skills', 'uacms', 'MY_CUSTOM_NOTES.md');
    fs.writeFileSync(userNote, 'Keep this file!\n');

    // Idempotent re-run must not duplicate the managed block or delete user files
    const rerun = executeInstall({
      cwd,
      homeDir,
      scope: 'project',
      agentIds: ['claude-code', 'antigravity', 'cursor', 'github-copilot'],
      moduleIds: selectedModules,
      installCompanionRules: true,
    });
    expect(rerun.failedInstallations).toHaveLength(0);
    const afterRerunCopilot = fs.readFileSync(copilotFile, 'utf8');
    expect(afterRerunCopilot.match(/<!-- UACMS:START/g)?.length).toBe(1);
    expect(fs.existsSync(userNote)).toBe(true);

    // Clean uninstall removes UACMS files & managed block, preserves team rules & user note
    const unres = executeUninstall({ cwd, homeDir, scope: 'project' });
    expect(unres.found).toBe(true);
    expect(fs.existsSync(path.join(cwd, '.claude', 'skills', 'uacms', 'SKILL.md'))).toBe(false);
    expect(fs.existsSync(path.join(cwd, '.cursor', 'rules', 'uacms.mdc'))).toBe(false);
    expect(fs.existsSync(userNote)).toBe(true);
    const finalCopilot = fs.readFileSync(copilotFile, 'utf8');
    expect(finalCopilot).toContain('# My Team Rules');
    expect(finalCopilot).not.toContain('<!-- UACMS:START');
  });

  it('supports global, custom directory, and local-only installations', () => {
    const cwd = makeTempDir('uacms-scopes-proj-');
    const homeDir = makeTempDir('uacms-scopes-home-');
    const customDir = makeTempDir('uacms-scopes-custom-');

    const globalRes = executeInstall({
      cwd,
      homeDir,
      scope: 'global',
      agentIds: ['antigravity', 'claude-code'],
      moduleIds: ['context-engineering'],
    });
    expect(globalRes.failedInstallations).toHaveLength(0);
    expect(fs.existsSync(path.join(homeDir, '.gemini', 'config', 'skills', 'uacms', 'SKILL.md'))).toBe(true);
    expect(fs.existsSync(path.join(homeDir, '.claude', 'skills', 'uacms', 'SKILL.md'))).toBe(true);

    const customRes = executeInstall({
      cwd,
      homeDir,
      scope: 'custom',
      customDir,
      agentIds: ['cursor'],
      moduleIds: ['code-review'],
    });
    expect(customRes.failedInstallations).toHaveLength(0);
    expect(fs.existsSync(path.join(customDir, 'uacms', 'SKILL.md'))).toBe(true);

    const localRes = executeInstall({
      cwd,
      homeDir,
      scope: 'project',
      agentIds: [],
      moduleIds: ['planning-and-requirements'],
      localOnly: true,
    });
    expect(localRes.failedInstallations).toHaveLength(0);
    expect(fs.existsSync(path.join(cwd, 'uacms', 'SKILL.md'))).toBe(true);
  });

  it('reports unsupported agent ids cleanly without crashing', () => {
    const cwd = makeTempDir('uacms-unsup-proj-');
    const plan = createInstallPlan({
      cwd,
      scope: 'project',
      agentIds: ['unknown-agent-xyz', 'claude-code'],
      moduleIds: ['code-review'],
    });
    expect(plan.unsupportedConfigs).toHaveLength(1);
    expect(plan.unsupportedConfigs[0]?.agentId).toBe('unknown-agent-xyz');
    expect(plan.selectedAgents.map((a) => a.id)).toEqual(['claude-code']);
    expect(plan.externalDownloads).toHaveLength(0);
    expect(plan.securityStatus.passed).toBe(true);
    expect(plan.estimatedFilesCount).toBeGreaterThan(10);
    expect(plan.estimatedDurationMs).toBeGreaterThan(0);
    expect(plan.estimatedDurationLabel).toBeTruthy();
    expect(plan.timeAdvisory).toMatch(/Fast offline install/i);
  });

  it('calculates dynamic install-time estimates and formats seconds vs minutes cleanly', () => {
    expect(formatDuration(450)).toBe('< 1 second');
    expect(formatDuration(15_000)).toBe('~15 seconds');
    expect(formatDuration(120_000)).toBe('~2 minutes');
    expect(formatDuration(150_000)).toBe('~2 min 30 sec');

    const fast = estimateInstallTiming({ filesCount: 35, diskKb: 320, externalDownloadsCount: 0 });
    expect(fast.estimatedDurationMs).toBeLessThan(60_000);
    expect(fast.timeAdvisory).toMatch(/Fast offline install/i);

    const longOp = estimateInstallTiming({ filesCount: 500, diskKb: 4000, externalDownloadsCount: 4 });
    expect(longOp.estimatedDurationMs).toBeGreaterThanOrEqual(60_000);
    expect(longOp.timeAdvisory).toMatch(/step away and check back in/i);
  });
});
