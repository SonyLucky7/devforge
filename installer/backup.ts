import fs from 'node:fs';
import path from 'node:path';
import { assertNoSymlinkEscape, assertPathInsideRoot, atomicWriteFile } from './platform.js';
import { sha256File } from './security.js';

export interface BackupEntry {
  originalPath: string;
  backupRelativePath: string;
  sha256: string;
  existed: boolean;
}

export interface BackupManifest {
  schemaVersion: '1.0.0';
  createdAt: string;
  rootBoundary: string;
  entries: BackupEntry[];
}

export class BackupSession {
  public readonly backupDir: string;
  private readonly rootBoundary: string;
  private readonly entries: BackupEntry[] = [];
  private counter = 0;
  private initialized = false;

  constructor(backupBaseDir: string, rootBoundary: string) {
    this.rootBoundary = path.resolve(rootBoundary);
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    this.backupDir = path.resolve(backupBaseDir, '.uacms-backup', stamp);
  }

  public snapshotFile(targetPath: string): void {
    const resolved = assertPathInsideRoot(targetPath, this.rootBoundary);
    assertNoSymlinkEscape(resolved, this.rootBoundary);

    if (!fs.existsSync(resolved)) {
      this.entries.push({
        originalPath: resolved,
        backupRelativePath: '',
        sha256: '',
        existed: false,
      });
      return;
    }

    if (!this.initialized) {
      fs.mkdirSync(this.backupDir, { recursive: true });
      this.initialized = true;
    }

    this.counter++;
    const relBackup = `files/${String(this.counter).padStart(4, '0')}-${path.basename(resolved)}`;
    const dest = path.join(this.backupDir, relBackup);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(resolved, dest);

    this.entries.push({
      originalPath: resolved,
      backupRelativePath: relBackup,
      sha256: sha256File(resolved),
      existed: true,
    });
  }

  public finalize(): string | null {
    if (!this.initialized && this.entries.length === 0) return null;
    if (!this.initialized) {
      fs.mkdirSync(this.backupDir, { recursive: true });
      this.initialized = true;
    }
    const manifest: BackupManifest = {
      schemaVersion: '1.0.0',
      createdAt: new Date().toISOString(),
      rootBoundary: this.rootBoundary,
      entries: this.entries,
    };
    atomicWriteFile(
      path.join(this.backupDir, 'backup-manifest.json'),
      JSON.stringify(manifest, null, 2) + '\n'
    );
    return this.backupDir;
  }

  public rollback(): number {
    let restored = 0;
    for (let i = this.entries.length - 1; i >= 0; i--) {
      const entry = this.entries[i]!;
      const resolved = assertPathInsideRoot(entry.originalPath, this.rootBoundary);
      if (entry.existed && entry.backupRelativePath) {
        const src = path.join(this.backupDir, entry.backupRelativePath);
        if (fs.existsSync(src)) {
          fs.mkdirSync(path.dirname(resolved), { recursive: true });
          fs.copyFileSync(src, resolved);
          restored++;
        }
      } else if (!entry.existed && fs.existsSync(resolved)) {
        fs.unlinkSync(resolved);
        restored++;
      }
    }
    return restored;
  }
}

export function restoreFromBackupDir(backupDir: string): {
  restored: number;
  removedCreated: number;
  manifest: BackupManifest;
} {
  const resolvedBackupDir = path.resolve(backupDir);
  const manifestPath = path.join(resolvedBackupDir, 'backup-manifest.json');
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Backup manifest not found at "${manifestPath}"`);
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as BackupManifest;
  let restored = 0;
  let removedCreated = 0;

  for (let i = manifest.entries.length - 1; i >= 0; i--) {
    const entry = manifest.entries[i]!;
    const resolvedTarget = assertPathInsideRoot(entry.originalPath, manifest.rootBoundary);
    assertNoSymlinkEscape(resolvedTarget, manifest.rootBoundary);
    if (entry.existed && entry.backupRelativePath) {
      const src = assertPathInsideRoot(
        path.join(resolvedBackupDir, entry.backupRelativePath),
        resolvedBackupDir
      );
      if (fs.existsSync(src)) {
        fs.mkdirSync(path.dirname(resolvedTarget), { recursive: true });
        fs.copyFileSync(src, resolvedTarget);
        restored++;
      }
    } else if (!entry.existed && fs.existsSync(resolvedTarget)) {
      fs.unlinkSync(resolvedTarget);
      removedCreated++;
    }
  }

  return { restored, removedCreated, manifest };
}
