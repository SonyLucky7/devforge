import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { detectInstalledAgents } from '../../installer/detect-agents.js';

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

describe('detectInstalledAgents', () => {
  it('detects agents via home markers, project markers, and environment variables', () => {
    const tmpProject = makeTempDir('uacms-detect-proj-');
    const tmpHome = makeTempDir('uacms-detect-home-');

    fs.mkdirSync(path.join(tmpHome, '.claude'), { recursive: true });
    fs.mkdirSync(path.join(tmpHome, '.gemini', 'antigravity'), { recursive: true });
    fs.mkdirSync(path.join(tmpProject, '.cursor'), { recursive: true });
    fs.writeFileSync(path.join(tmpProject, 'AGENTS.md'), '# Agents\n');

    const results = detectInstalledAgents({
      cwd: tmpProject,
      homeDir: tmpHome,
      env: { CODEX_HOME: path.join(tmpHome, 'custom-codex') },
      checkPathCommands: false,
    });

    const byId = new Map(results.map((r) => [r.agent.id, r]));

    expect(byId.get('claude-code')?.detected).toBe(true);
    expect(byId.get('claude-code')?.signals).toContain('home:~/.claude');

    expect(byId.get('antigravity')?.detected).toBe(true);
    expect(byId.get('antigravity')?.resolvedGlobalDir).toBe(
      path.join(tmpHome, '.gemini', 'config', 'skills')
    );

    expect(byId.get('cursor')?.detected).toBe(true);
    expect(byId.get('cursor')?.signals).toContain('project:.cursor');

    expect(byId.get('codex')?.detected).toBe(true);
    expect(byId.get('codex')?.signals).toContain('env:CODEX_HOME');
    expect(byId.get('codex')?.resolvedGlobalDir).toBe(
      path.join(tmpHome, 'custom-codex', 'skills')
    );

    expect(byId.get('windsurf')?.detected).toBe(false);
    expect(byId.get('continue')?.detected).toBe(false);
  });

  it('returns zero detected agents in a completely clean environment', () => {
    const tmpProject = makeTempDir('uacms-clean-proj-');
    const tmpHome = makeTempDir('uacms-clean-home-');

    const results = detectInstalledAgents({
      cwd: tmpProject,
      homeDir: tmpHome,
      env: {},
      checkPathCommands: false,
    });

    expect(results.filter((r) => r.detected)).toHaveLength(0);
    expect(results.length).toBeGreaterThanOrEqual(12);
  });
});
