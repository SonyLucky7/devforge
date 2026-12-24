import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { executeInstall } from '../../installer/install.js';
import { checkUpdateStatus, executeUpdate, rollbackUpdate } from '../../installer/update.js';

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

describe('update and local-modification protection', () => {
  it('blocks overwrite when user edits a managed file unless --force is passed, and supports rollback', async () => {
    const cwd = makeTempDir('uacms-upd-proj-');
    const homeDir = makeTempDir('uacms-upd-home-');

    const install = executeInstall({
      cwd,
      homeDir,
      scope: 'project',
      agentIds: ['claude-code'],
      moduleIds: ['code-review'],
    });
    expect(install.failedInstallations).toHaveLength(0);

    const skillFile = path.join(cwd, '.claude', 'skills', 'uacms', 'skills', 'code-review', 'SKILL.md');
    const initialStatus = await checkUpdateStatus({ cwd, homeDir, scope: 'project' });
    expect(initialStatus.found).toBe(true);
    expect(initialStatus.locallyModifiedFiles).toHaveLength(0);

    // User customizes managed file locally
    fs.appendFileSync(skillFile, '\n<!-- local custom team note -->\n');

    const blocked = await executeUpdate({ cwd, homeDir, scope: 'project' });
    expect(blocked.blockedByLocalChanges).toBe(true);
    expect(blocked.updated).toBe(false);
    expect(blocked.status.locallyModifiedFiles).toContain(skillFile);

    // Explicit --force applies update AND creates a backup enabling rollback
    const forced = await executeUpdate({ cwd, homeDir, scope: 'project', force: true });
    expect(forced.blockedByLocalChanges).toBe(false);
    expect(forced.updated).toBe(true);
    expect(forced.backupDir).toBeTruthy();
    expect(fs.readFileSync(skillFile, 'utf8')).not.toContain('local custom team note');

    // Rollback restores user's edited version cleanly
    const rb = rollbackUpdate(forced.backupDir!);
    expect(rb.restored).toBeGreaterThan(0);
    expect(fs.readFileSync(skillFile, 'utf8')).toContain('local custom team note');
  });
});
