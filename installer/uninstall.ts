import fs from 'node:fs';
import path from 'node:path';
import { InstallManifestSchema, type InstallManifest, type InstallScope } from './types.js';
import {
  assertNoSymlinkEscape,
  assertPathInsideRoot,
  atomicWriteFile,
  getHomeDir,
} from './platform.js';
import { removeManagedBlock } from '../agents/adapters/index.js';
import { MANIFEST_FILENAME } from './install.js';

export interface UninstallOptions {
  cwd: string;
  homeDir?: string;
  scope: InstallScope;
  customDir?: string;
  localOnly?: boolean;
  dryRun?: boolean;
}

export interface UninstallResult {
  found: boolean;
  dryRun: boolean;
  manifestPath: string;
  removedFiles: string[];
  cleanedBlocks: string[];
  preservedUserFiles: string[];
  removedDirs: string[];
}

export function locateManifestPath(options: UninstallOptions): string {
  const cwd = path.resolve(options.cwd);
  const homeDir = getHomeDir(options.homeDir);

  if (options.scope === 'custom' && options.customDir) {
    return path.resolve(options.customDir, 'uacms', MANIFEST_FILENAME);
  }
  if (options.localOnly) {
    return path.resolve(cwd, 'uacms', MANIFEST_FILENAME);
  }
  if (options.scope === 'global') {
    return path.resolve(homeDir, '.uacms', MANIFEST_FILENAME);
  }
  return path.resolve(cwd, '.agents', MANIFEST_FILENAME);
}

function pruneEmptyDirsUpward(startDir: string, stopRoot: string, removedDirs: string[], dryRun: boolean): void {
  let cursor = path.resolve(startDir);
  const resolvedStop = path.resolve(stopRoot);

  while (cursor !== resolvedStop && cursor.startsWith(resolvedStop)) {
    if (!fs.existsSync(cursor)) {
      cursor = path.dirname(cursor);
      continue;
    }
    const entries = fs.readdirSync(cursor);
    if (entries.length === 0) {
      if (!dryRun) {
        fs.rmdirSync(cursor);
      }
      removedDirs.push(cursor);
      cursor = path.dirname(cursor);
    } else {
      break;
    }
  }
}

function listRemainingFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listRemainingFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

/**
 * Safely uninstall UACMS using the verified install manifest.
 * Removes ONLY UACMS-managed files & managed Markdown blocks; preserves ALL user-created files.
 */
export function executeUninstall(options: UninstallOptions): UninstallResult {
  const manifestPath = locateManifestPath(options);
  const dryRun = Boolean(options.dryRun);

  if (!fs.existsSync(manifestPath)) {
    return {
      found: false,
      dryRun,
      manifestPath,
      removedFiles: [],
      cleanedBlocks: [],
      preservedUserFiles: [],
      removedDirs: [],
    };
  }

  const raw = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const manifest: InstallManifest = InstallManifestSchema.parse(raw);
  const rootBoundary = path.resolve(manifest.targetRoot);

  const removedFiles: string[] = [];
  const cleanedBlocks: string[] = [];
  const preservedUserFiles: string[] = [];
  const removedDirs: string[] = [];

  // 1. Remove UACMS-managed files ONLY
  for (const record of manifest.managedFiles) {
    const safePath = assertPathInsideRoot(record.absolutePath, rootBoundary);
    assertNoSymlinkEscape(safePath, rootBoundary);
    if (fs.existsSync(safePath)) {
      if (!dryRun) {
        fs.unlinkSync(safePath);
      }
      removedFiles.push(safePath);
    }
  }

  // 2. Strip delimited UACMS blocks while preserving all user-written content
  for (const block of manifest.managedBlocks) {
    const safePath = assertPathInsideRoot(block.filePath, rootBoundary);
    assertNoSymlinkEscape(safePath, rootBoundary);
    if (!fs.existsSync(safePath)) continue;

    const current = fs.readFileSync(safePath, 'utf8');
    const { updatedContent, removed, isEmptyAfterRemoval } = removeManagedBlock(current);
    if (!removed) continue;

    if (block.createdFile && isEmptyAfterRemoval) {
      if (!dryRun) fs.unlinkSync(safePath);
      removedFiles.push(safePath);
    } else {
      if (!dryRun) atomicWriteFile(safePath, updatedContent);
      cleanedBlocks.push(safePath);
    }
  }

  // 3. Remove manifest itself
  const safeManifest = assertPathInsideRoot(manifestPath, rootBoundary);
  if (!dryRun && fs.existsSync(safeManifest)) {
    fs.unlinkSync(safeManifest);
  }
  removedFiles.push(safeManifest);

  // 4. Identify any user-created files inside skill install dirs and prune empty dirs cleanly
  const managedSet = new Set(removedFiles.map((f) => path.resolve(f)));
  for (const skillDir of manifest.skillInstallDirs) {
    const safeDir = assertPathInsideRoot(skillDir, rootBoundary);
    const remaining = listRemainingFiles(safeDir).filter((f) => !managedSet.has(path.resolve(f)));
    preservedUserFiles.push(...remaining);

    // Prune empty nested directories
    if (!dryRun && fs.existsSync(safeDir)) {
      const subdirs = [
        path.join(safeDir, 'core'),
        path.join(safeDir, 'skills'),
        path.join(safeDir, 'references'),
      ];
      for (const sd of subdirs) {
        if (!fs.existsSync(sd)) continue;
        // Walk bottom-up inside sd
        const walkAndPrune = (dir: string) => {
          for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
            if (e.isDirectory()) walkAndPrune(path.join(dir, e.name));
          }
          if (fs.readdirSync(dir).length === 0) {
            fs.rmdirSync(dir);
            removedDirs.push(dir);
          }
        };
        walkAndPrune(sd);
      }
      if (fs.existsSync(safeDir) && fs.readdirSync(safeDir).length === 0) {
        pruneEmptyDirsUpward(safeDir, rootBoundary, removedDirs, false);
      }
    }
  }

  return {
    found: true,
    dryRun,
    manifestPath: safeManifest,
    removedFiles,
    cleanedBlocks,
    preservedUserFiles,
    removedDirs,
  };
}
