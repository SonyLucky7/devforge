import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { getPackageRoot } from '../../installer/platform.js';

const ROOT = getPackageRoot();
const CLI_BIN = path.join(ROOT, 'dist', 'installer', 'index.js');
const tempDirs: string[] = [];

function runCli(args: string[], cwd: string): string {
  return execFileSync(process.execPath, [CLI_BIN, ...args], {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, NO_COLOR: '1' },
  });
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()!;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

describe('Compiled CLI end-to-end integration', () => {
  it('executes list-agents, list-skills, route --json, audit, install, status, update --check, and uninstall', () => {
    expect(fs.existsSync(CLI_BIN)).toBe(true);
    const sandbox = fs.mkdtempSync(path.join(os.tmpdir(), 'uacms-cli-e2e-'));
    tempDirs.push(sandbox);

    const agentsOut = runCli(['list-agents'], sandbox);
    expect(agentsOut).toContain('claude-code');
    expect(agentsOut).toContain('antigravity');
    expect(agentsOut).toContain('verified');
    expect(agentsOut).toContain('experimental');

    const skillsOut = runCli(['list-skills'], sandbox);
    expect(skillsOut).toContain('32 modules');
    expect(skillsOut).toContain('brain');
    expect(skillsOut).toContain('human-craft');
    expect(skillsOut).toContain('visual-readability-qa');
    expect(skillsOut).toContain('skill-authoring');
    expect(skillsOut).toContain('git-workflow');
    expect(skillsOut).toContain('browser-testing');
    expect(skillsOut).toContain('subagent-orchestration');
    expect(skillsOut).toContain('requirements-grilling');
    expect(skillsOut).toContain('editorial-web-craft');
    expect(skillsOut).toContain('context-engineering');

    const routeJson = JSON.parse(runCli(['route', '--json', 'Build a Next.js website'], sandbox));
    expect(routeJson.modules.map((m: { id: string }) => m.id)).toContain('frontend-engineering');

    const auditOut = runCli(['audit'], sandbox);
    expect(auditOut).toContain('Security findings:   0');
    expect(auditOut).toContain('VALID');

    const installOut = runCli(
      [
        'install',
        '--yes',
        '--agents',
        'claude-code,antigravity,cursor',
        '--preset',
        'fullstack-web',
        '--scope',
        'project',
      ],
      sandbox
    );
    expect(installOut).toContain('INSTALLED');
    expect(fs.existsSync(path.join(sandbox, '.claude', 'skills', 'uacms', 'SKILL.md'))).toBe(true);
    expect(fs.existsSync(path.join(sandbox, '.agents', 'skills', 'uacms', 'SKILL.md'))).toBe(true);
    expect(fs.existsSync(path.join(sandbox, '.cursor', 'rules', 'uacms.mdc'))).toBe(true);

    const statusOut = runCli(['status', '--scope', 'project'], sandbox);
    expect(statusOut).toContain('v1.0.0');

    const updateOut = runCli(['update', '--check', '--scope', 'project'], sandbox);
    expect(updateOut).toContain('Locally modified:    0');

    const uninstallOut = runCli(['uninstall', '--scope', 'project'], sandbox);
    expect(uninstallOut).toContain('UACMS Uninstalled Safely');
    expect(fs.existsSync(path.join(sandbox, '.claude', 'skills', 'uacms', 'SKILL.md'))).toBe(false);
    expect(fs.existsSync(path.join(sandbox, '.cursor', 'rules', 'uacms.mdc'))).toBe(false);
  });
});
