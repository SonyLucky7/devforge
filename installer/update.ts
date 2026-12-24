import fs from 'node:fs';
import path from 'node:path';
import { InstallManifestSchema, type InstallManifest, type InstallScope } from './types.js';
import { loadPackageVersion } from './compatibility.js';
import { getPackageRoot } from './platform.js';
import { sha256File, validateHttpsUrl } from './security.js';
import { executeInstall } from './install.js';
import { locateManifestPath } from './uninstall.js';
import { restoreFromBackupDir } from './backup.js';

export interface UpdateCheckResult {
  found: boolean;
  manifestPath: string;
  installedVersion: string | null;
  availableLocalVersion: string;
  remoteLatestVersion?: string | null;
  locallyModifiedFiles: string[];
  missingFiles: string[];
  intactFilesCount: number;
  needsUpdate: boolean;
  manifest?: InstallManifest;
}

export interface UpdateOptions {
  cwd: string;
  homeDir?: string;
  scope: InstallScope;
  customDir?: string;
  localOnly?: boolean;
  checkOnly?: boolean;
  force?: boolean;
  dryRun?: boolean;
  checkRemoteRegistry?: boolean;
  packageRoot?: string;
}

export async function fetchLatestNpmVersion(packageName = 'universal-ai-coding'): Promise<string | null> {
  const url = validateHttpsUrl(`https://registry.npmjs.org/${encodeURIComponent(packageName)}/latest`, [
    'registry.npmjs.org',
  ]);
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(5000),
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { version?: string };
    return typeof data.version === 'string' ? data.version : null;
  } catch {
    return null;
  }
}

/**
 * Inspect an existing installation, verify SHA-256 integrity of every managed file,
 * detect local user edits, and compare installed vs current UACMS version.
 */
export async function checkUpdateStatus(options: UpdateOptions): Promise<UpdateCheckResult> {
  const packageRoot = getPackageRoot(options.packageRoot);
  const availableLocalVersion = loadPackageVersion(packageRoot);
  const manifestPath = locateManifestPath(options);

  let remoteLatestVersion: string | null | undefined;
  if (options.checkRemoteRegistry) {
    remoteLatestVersion = await fetchLatestNpmVersion();
  }

  if (!fs.existsSync(manifestPath)) {
    return {
      found: false,
      manifestPath,
      installedVersion: null,
      availableLocalVersion,
      remoteLatestVersion,
      locallyModifiedFiles: [],
      missingFiles: [],
      intactFilesCount: 0,
      needsUpdate: false,
    };
  }

  const manifest = InstallManifestSchema.parse(JSON.parse(fs.readFileSync(manifestPath, 'utf8')));
  const locallyModifiedFiles: string[] = [];
  const missingFiles: string[] = [];
  let intactFilesCount = 0;

  for (const record of manifest.managedFiles) {
    if (!fs.existsSync(record.absolutePath)) {
      missingFiles.push(record.absolutePath);
      continue;
    }
    const actualHash = sha256File(record.absolutePath);
    if (actualHash !== record.sha256) {
      locallyModifiedFiles.push(record.absolutePath);
    } else {
      intactFilesCount++;
    }
  }

  const needsUpdate =
    manifest.version !== availableLocalVersion ||
    missingFiles.length > 0 ||
    (Boolean(remoteLatestVersion) && remoteLatestVersion !== manifest.version);

  return {
    found: true,
    manifestPath,
    installedVersion: manifest.version,
    availableLocalVersion,
    remoteLatestVersion,
    locallyModifiedFiles,
    missingFiles,
    intactFilesCount,
    needsUpdate,
    manifest,
  };
}

/**
 * Safely apply an update to an existing UACMS installation.
 * Refuses to overwrite locally modified files unless `force: true` (always creating a backup first).
 */
export async function executeUpdate(options: UpdateOptions): Promise<{
  status: UpdateCheckResult;
  updated: boolean;
  blockedByLocalChanges: boolean;
  backupDir: string | null;
}> {
  const status = await checkUpdateStatus(options);
  if (!status.found || !status.manifest) {
    return { status, updated: false, blockedByLocalChanges: false, backupDir: null };
  }
  if (options.checkOnly) {
    return { status, updated: false, blockedByLocalChanges: false, backupDir: null };
  }
  if (status.locallyModifiedFiles.length > 0 && !options.force) {
    return { status, updated: false, blockedByLocalChanges: true, backupDir: null };
  }

  const isLocalOnly = status.manifest.agents.includes('local-only');
  const installRes = executeInstall({
    cwd: options.cwd,
    homeDir: options.homeDir,
    scope: status.manifest.scope,
    customDir: options.scope === 'custom' ? options.customDir : undefined,
    agentIds: isLocalOnly ? [] : status.manifest.agents,
    moduleIds: status.manifest.modules,
    localOnly: isLocalOnly,
    installCompanionRules: status.manifest.companionRulesEnabled,
    dryRun: options.dryRun,
    packageRoot: options.packageRoot,
  });

  return {
    status,
    updated: !options.dryRun && installRes.failedInstallations.length === 0,
    blockedByLocalChanges: false,
    backupDir: installRes.backupDir,
  };
}

export function rollbackUpdate(backupDir: string): {
  restored: number;
  removedCreated: number;
} {
  const res = restoreFromBackupDir(backupDir);
  return { restored: res.restored, removedCreated: res.removedCreated };
}
