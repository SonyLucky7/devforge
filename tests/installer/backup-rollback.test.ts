import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { BackupSession, restoreFromBackupDir } from '../../installer/backup.js';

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

describe('BackupSession and rollback', () => {
  it('snapshots existing files, restores previous content, and removes newly created files on rollback', () => {
    const root = makeTempDir('uacms-backup-');
    const existingFile = path.join(root, 'existing.md');
    const newFile = path.join(root, 'nested', 'created.md');
    fs.writeFileSync(existingFile, 'ORIGINAL_CONTENT\n');

    const session = new BackupSession(root, root);
    session.snapshotFile(existingFile);
    session.snapshotFile(newFile);

    fs.writeFileSync(existingFile, 'MODIFIED_CONTENT\n');
    fs.mkdirSync(path.dirname(newFile), { recursive: true });
    fs.writeFileSync(newFile, 'NEW_CONTENT\n');

    const backupDir = session.finalize();
    expect(backupDir).toBeTruthy();

    const restore = restoreFromBackupDir(backupDir!);
    expect(restore.restored).toBe(1);
    expect(restore.removedCreated).toBe(1);
    expect(fs.readFileSync(existingFile, 'utf8')).toBe('ORIGINAL_CONTENT\n');
    expect(fs.existsSync(newFile)).toBe(false);
  });
});
