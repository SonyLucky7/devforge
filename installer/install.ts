import fs from 'node:fs';
import path from 'node:path';
import type {
  AgentDefinition,
  InstallManifest,
  InstallOptions,
  InstallPlan,
  InstallResult,
  ManagedBlockRecord,
  ManagedFileRecord,
  PlannedCompanionWrite,
  PlannedInstallTarget,
} from './types.js';
import {
  loadAgentRegistry,
  loadPackageVersion,
  loadSkillCatalog,
  resolveSelectedModules,
} from './compatibility.js';
import {
  assertNoSymlinkEscape,
  assertPathInsideRoot,
  atomicWriteFile,
  getHomeDir,
  getPackageRoot,
  resolveAgentSkillsBaseDir,
} from './platform.js';
import { auditSkillPackage, sha256 } from './security.js';
import { BackupSession } from './backup.js';
import { renderCompanionContent, upsertManagedBlock } from '../agents/adapters/index.js';

export const MANIFEST_FILENAME = 'uacms-manifest.json';

function resolveManifestLocation(
  scope: InstallOptions['scope'],
  cwd: string,
  homeDir: string,
  customDir?: string,
  localOnly?: boolean
): { manifestPath: string; backupBaseDir: string; rootBoundary: string } {
  if (scope === 'custom' && customDir) {
    const resolved = path.resolve(customDir);
    return {
      manifestPath: path.join(resolved, 'uacms', MANIFEST_FILENAME),
      backupBaseDir: resolved,
      rootBoundary: resolved,
    };
  }
  if (localOnly) {
    const base = path.resolve(cwd);
    return {
      manifestPath: path.join(base, 'uacms', MANIFEST_FILENAME),
      backupBaseDir: base,
      rootBoundary: base,
    };
  }
  if (scope === 'global') {
    const base = path.join(homeDir, '.uacms');
    return {
      manifestPath: path.join(base, MANIFEST_FILENAME),
      backupBaseDir: base,
      rootBoundary: homeDir,
    };
  }
  const base = path.resolve(cwd);
  return {
    manifestPath: path.join(base, '.agents', MANIFEST_FILENAME),
    backupBaseDir: base,
    rootBoundary: base,
  };
}

function buildTailoredSkillMd(
  packageRoot: string,
  version: string,
  enabledModuleIds: string[],
  totalCatalogCount: number
): string {
  const original = fs.readFileSync(path.join(packageRoot, 'SKILL.md'), 'utf8');
  const note = `\n> **Installed UACMS Profile:** v${version} — **${enabledModuleIds.length}/${totalCatalogCount}** modules active (${enabledModuleIds.join(', ')}). All files are self-contained inside this skill directory.\n`;
  return original.replace(
    '## Activation Protocol (Follow in Order)',
    `${note}\n## Activation Protocol (Follow in Order)`
  );
}

export function formatDuration(ms: number): string {
  if (ms < 1000) return '< 1 second';
  const totalSec = Math.ceil(ms / 1000);
  if (totalSec < 60) return `~${totalSec} second${totalSec === 1 ? '' : 's'}`;
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return secs > 0
    ? `~${mins} min ${secs} sec`
    : `~${mins} minute${mins === 1 ? '' : 's'}`;
}

export function estimateInstallTiming(params: {
  filesCount: number;
  diskKb: number;
  externalDownloadsCount: number;
}): { estimatedDurationMs: number; estimatedDurationLabel: string; timeAdvisory: string } {
  // Local atomic copy + SHA-256 hashing + backup overhead (~8ms/file + 0.4ms/KB + 150ms baseline)
  // Plus ~45s per external repo if any external downloads were ever configured.
  const estimatedDurationMs = Math.round(
    150 + params.filesCount * 8 + params.diskKb * 0.4 + params.externalDownloadsCount * 45_000
  );
  const estimatedDurationLabel = formatDuration(estimatedDurationMs);
  const timeAdvisory =
    estimatedDurationMs >= 60_000
      ? `Time is valuable — you can step away and check back in ${estimatedDurationLabel}.`
      : `Fast offline install (${estimatedDurationLabel}) — no external downloads needed, ready almost immediately.`;
  return { estimatedDurationMs, estimatedDurationLabel, timeAdvisory };
}

export function createInstallPlan(options: InstallOptions): InstallPlan {
  const packageRoot = getPackageRoot(options.packageRoot);
  const registry = loadAgentRegistry(packageRoot);
  const catalog = loadSkillCatalog(packageRoot);
  const version = loadPackageVersion(packageRoot);
  const cwd = path.resolve(options.cwd);
  const homeDir = getHomeDir(options.homeDir);

  const enabledModules = resolveSelectedModules(options.moduleIds, catalog);

  // Deduplicate references required by enabled modules + always include distilled patterns & repo catalog
  const refSet = new Set<string>([
    'references/github-repositories/distilled-patterns.md',
    'references/github-repositories/catalog.json',
  ]);
  for (const mod of enabledModules) {
    for (const r of mod.references) {
      refSet.add(r);
    }
  }
  const referencesToCopy = [...refSet].filter((rel) =>
    fs.existsSync(path.join(packageRoot, rel))
  );

  const selectedAgents: AgentDefinition[] = [];
  const skippedAgents: Array<{ agentId: string; reason: string }> = [];
  const unsupportedConfigs: Array<{ agentId: string; reason: string }> = [];
  const targetMap = new Map<string, PlannedInstallTarget>();
  const companions: PlannedCompanionWrite[] = [];

  if (options.localOnly) {
    const localSkillDir = path.resolve(cwd, 'uacms');
    targetMap.set(localSkillDir, {
      agentIds: ['local-only'],
      skillDir: localSkillDir,
      rootBoundary: cwd,
    });
  } else {
    const uniqueIds = Array.from(new Set(options.agentIds));
    for (const id of uniqueIds) {
      const agent = registry.agents.find((a) => a.id === id);
      if (!agent) {
        unsupportedConfigs.push({ agentId: id, reason: `Unknown agent id "${id}"` });
        continue;
      }
      if (!agent.scopes.includes(options.scope)) {
        unsupportedConfigs.push({
          agentId: id,
          reason: `${agent.name} does not support "${options.scope}" scope`,
        });
        continue;
      }

      const baseDir = resolveAgentSkillsBaseDir(agent, options.scope, {
        cwd,
        homeDir,
        customDir: options.customDir,
      });
      if (!baseDir) {
        unsupportedConfigs.push({
          agentId: id,
          reason: `Could not resolve skill directory for ${agent.name} (${options.scope})`,
        });
        continue;
      }

      const rootBoundary =
        options.scope === 'custom'
          ? path.resolve(options.customDir!)
          : options.scope === 'global'
            ? homeDir
            : cwd;

      const skillDir = assertPathInsideRoot(path.join(baseDir, 'uacms'), rootBoundary);
      selectedAgents.push(agent);

      const existing = targetMap.get(skillDir);
      if (existing) {
        existing.agentIds.push(agent.id);
      } else {
        targetMap.set(skillDir, {
          agentIds: [agent.id],
          skillDir,
          rootBoundary,
        });
      }

      // Optional companion rule pointer for project scope (never clobbers global user configs)
      if (
        options.installCompanionRules !== false &&
        options.scope === 'project' &&
        agent.companionRuleFile &&
        agent.adapterType !== 'skill-directory'
      ) {
        const compPath = assertPathInsideRoot(path.join(cwd, agent.companionRuleFile), cwd);
        const mode =
          agent.adapterType === 'skill-directory-plus-managed-block' ? 'managed-block' : 'file';
        if (!companions.some((c) => c.filePath === compPath)) {
          companions.push({
            agentId: agent.id,
            filePath: compPath,
            mode,
            rootBoundary: cwd,
          });
        }
      }
    }
  }

  const securityAudit = auditSkillPackage(packageRoot);

  // Disk & time estimate: core (~48KB, 9 files) + selected modules + references + legal docs × target count
  const perTargetKb =
    48 +
    enabledModules.reduce((sum, m) => sum + m.estimatedSizeKb, 0) +
    referencesToCopy.length * 8;
  const perTargetFiles = 1 + 8 + 1 + enabledModules.length + referencesToCopy.length + 3;
  const targetCount = Math.max(1, targetMap.size);
  const estimatedDiskKb = perTargetKb * targetCount;
  const estimatedFilesCount = perTargetFiles * targetCount + companions.length;
  const timing = estimateInstallTiming({
    filesCount: estimatedFilesCount,
    diskKb: estimatedDiskKb,
    externalDownloadsCount: 0,
  });

  const { manifestPath } = resolveManifestLocation(
    options.scope,
    cwd,
    homeDir,
    options.customDir,
    options.localOnly
  );

  return {
    version,
    scope: options.scope,
    selectedAgents,
    skippedAgents,
    unsupportedConfigs,
    targets: [...targetMap.values()],
    companions,
    enabledModules,
    referencesToCopy,
    estimatedFilesCount,
    estimatedDiskKb,
    estimatedDurationMs: timing.estimatedDurationMs,
    estimatedDurationLabel: timing.estimatedDurationLabel,
    timeAdvisory: timing.timeAdvisory,
    externalDownloads: [], // 100% self-contained inside UACMS — zero external downloads!
    securityStatus: {
      passed: securityAudit.passed,
      findingsCount: securityAudit.findings.length,
      summary: securityAudit.passed
        ? `PASSED (${securityAudit.scannedFiles} inert files verified, 0 scripts, 0 vulnerabilities)`
        : `FAILED (${securityAudit.findings.length} security finding(s) detected)`,
    },
    manifestPath,
  };
}

export function executeInstall(options: InstallOptions): InstallResult {
  const startedAt = Date.now();
  const packageRoot = getPackageRoot(options.packageRoot);
  const catalog = loadSkillCatalog(packageRoot);
  const registry = loadAgentRegistry(packageRoot);
  const cwd = path.resolve(options.cwd);
  const homeDir = getHomeDir(options.homeDir);

  const plan = createInstallPlan(options);

  if (!plan.securityStatus.passed) {
    throw new Error(
      `Installation blocked by UACMS security gate: ${plan.securityStatus.summary}`
    );
  }

  if (options.dryRun) {
    return {
      plan,
      dryRun: true,
      succeededTargets: plan.targets.map((t) => t.skillDir),
      succeededAgents: options.localOnly
        ? ['local-only']
        : plan.selectedAgents.map((a) => a.id),
      skippedAgents: plan.skippedAgents,
      unsupportedConfigs: plan.unsupportedConfigs,
      failedInstallations: [],
      backupDir: null,
      manifestPath: plan.manifestPath,
      filesWritten: 0,
      elapsedMs: Date.now() - startedAt,
      rolledBack: false,
    };
  }

  const { backupBaseDir, rootBoundary } = resolveManifestLocation(
    options.scope,
    cwd,
    homeDir,
    options.customDir,
    options.localOnly
  );
  const backup = new BackupSession(backupBaseDir, rootBoundary);

  const managedFiles: ManagedFileRecord[] = [];
  const managedBlocks: ManagedBlockRecord[] = [];
  const succeededTargets: string[] = [];
  const succeededAgents = new Set<string>();
  const failedInstallations: Array<{ target: string; error: string }> = [];
  let filesWritten = 0;

  const coreDir = path.join(packageRoot, 'core');
  const coreFiles = fs
    .readdirSync(coreDir)
    .filter((f) => f.endsWith('.md'))
    .sort();

  const legalDocs = ['LICENSE', 'THIRD_PARTY_NOTICES.md', 'ATTRIBUTION.md'].filter((f) =>
    fs.existsSync(path.join(packageRoot, f))
  );

  const filteredCatalogJson =
    JSON.stringify(
      {
        schemaVersion: catalog.schemaVersion,
        version: plan.version,
        modules: plan.enabledModules,
      },
      null,
      2
    ) + '\n';

  const tailoredSkillMd = buildTailoredSkillMd(
    packageRoot,
    plan.version,
    plan.enabledModules.map((m) => m.id),
    catalog.modules.length
  );

  const writeManaged = (
    destPath: string,
    relativePath: string,
    content: string | Buffer,
    boundary: string
  ) => {
    const safeDest = assertPathInsideRoot(destPath, boundary);
    assertNoSymlinkEscape(safeDest, boundary);
    backup.snapshotFile(safeDest);
    atomicWriteFile(safeDest, content);
    managedFiles.push({
      relativePath,
      absolutePath: safeDest,
      sha256: sha256(content),
    });
    filesWritten++;
  };

  try {
    for (const target of plan.targets) {
      assertPathInsideRoot(target.skillDir, target.rootBoundary);
      assertNoSymlinkEscape(target.skillDir, target.rootBoundary);

      // 1. Root SKILL.md
      writeManaged(
        path.join(target.skillDir, 'SKILL.md'),
        'SKILL.md',
        tailoredSkillMd,
        target.rootBoundary
      );

      // 2. Core router & workflow engines
      for (const coreFile of coreFiles) {
        const src = path.join(coreDir, coreFile);
        writeManaged(
          path.join(target.skillDir, 'core', coreFile),
          `core/${coreFile}`,
          fs.readFileSync(src, 'utf8'),
          target.rootBoundary
        );
      }

      // 3. Enabled domain skill modules + filtered catalog
      writeManaged(
        path.join(target.skillDir, 'skills', 'catalog.json'),
        'skills/catalog.json',
        filteredCatalogJson,
        target.rootBoundary
      );
      for (const mod of plan.enabledModules) {
        const src = path.join(packageRoot, 'skills', mod.id, 'SKILL.md');
        writeManaged(
          path.join(target.skillDir, 'skills', mod.id, 'SKILL.md'),
          `skills/${mod.id}/SKILL.md`,
          fs.readFileSync(src, 'utf8'),
          target.rootBoundary
        );
      }

      // 4. Required deep L3 references
      for (const refRel of plan.referencesToCopy) {
        const src = path.join(packageRoot, refRel);
        writeManaged(
          path.join(target.skillDir, refRel),
          refRel,
          fs.readFileSync(src, 'utf8'),
          target.rootBoundary
        );
      }

      // 5. Attribution & license notices
      for (const doc of legalDocs) {
        const src = path.join(packageRoot, doc);
        writeManaged(
          path.join(target.skillDir, doc),
          doc,
          fs.readFileSync(src, 'utf8'),
          target.rootBoundary
        );
      }

      succeededTargets.push(target.skillDir);
      for (const aid of target.agentIds) succeededAgents.add(aid);
    }

    // 6. Companion rules / safe managed blocks (preserving existing user content)
    for (const comp of plan.companions) {
      const agent = registry.agents.find((a) => a.id === comp.agentId);
      if (!agent) continue;
      const matchingTarget = plan.targets.find((t) => t.agentIds.includes(comp.agentId));
      if (!matchingTarget) continue;

      const relSkillPath = path.relative(cwd, matchingTarget.skillDir).replace(/\\/g, '/');
      const rendered = renderCompanionContent(agent, {
        skillPath: relSkillPath.startsWith('..') ? matchingTarget.skillDir : relSkillPath,
        version: plan.version,
        modulesCount: plan.enabledModules.length,
        packageRoot,
      });
      if (!rendered) continue;

      const safePath = assertPathInsideRoot(comp.filePath, comp.rootBoundary);
      assertNoSymlinkEscape(safePath, comp.rootBoundary);
      backup.snapshotFile(safePath);

      if (rendered.mode === 'managed-block') {
        const existed = fs.existsSync(safePath);
        const existing = existed ? fs.readFileSync(safePath, 'utf8') : '';
        const nextContent = upsertManagedBlock(existing, rendered.content);
        atomicWriteFile(safePath, nextContent);
        managedBlocks.push({
          filePath: safePath,
          createdFile: !existed,
          agentId: comp.agentId,
        });
        filesWritten++;
      } else {
        atomicWriteFile(safePath, rendered.content);
        managedFiles.push({
          relativePath: path.relative(comp.rootBoundary, safePath).replace(/\\/g, '/'),
          absolutePath: safePath,
          sha256: sha256(rendered.content),
        });
        filesWritten++;
      }
    }

    const backupDir = backup.finalize();
    const now = new Date().toISOString();
    let installedAt = now;
    if (fs.existsSync(plan.manifestPath)) {
      try {
        const prev = JSON.parse(fs.readFileSync(plan.manifestPath, 'utf8')) as InstallManifest;
        if (prev.installedAt) installedAt = prev.installedAt;
      } catch {
        // ignore corrupted prior manifest
      }
    }

    const manifest: InstallManifest = {
      schemaVersion: '1.0.0',
      packageName: 'universal-ai-coding',
      version: plan.version,
      installedAt,
      updatedAt: now,
      scope: plan.scope,
      targetRoot: rootBoundary,
      skillInstallDirs: succeededTargets,
      agents: [...succeededAgents],
      modules: plan.enabledModules.map((m) => m.id),
      companionRulesEnabled: options.installCompanionRules !== false,
      managedFiles,
      managedBlocks,
      backupDir,
    };

    const safeManifest = assertPathInsideRoot(plan.manifestPath, rootBoundary);
    assertNoSymlinkEscape(safeManifest, rootBoundary);
    atomicWriteFile(safeManifest, JSON.stringify(manifest, null, 2) + '\n');

    return {
      plan,
      dryRun: false,
      succeededTargets,
      succeededAgents: [...succeededAgents],
      skippedAgents: plan.skippedAgents,
      unsupportedConfigs: plan.unsupportedConfigs,
      failedInstallations,
      backupDir,
      manifestPath: safeManifest,
      filesWritten,
      elapsedMs: Date.now() - startedAt,
      rolledBack: false,
    };
  } catch (err) {
    backup.rollback();
    failedInstallations.push({
      target: plan.targets[0]?.skillDir || plan.manifestPath,
      error: err instanceof Error ? err.message : String(err),
    });
    return {
      plan,
      dryRun: false,
      succeededTargets: [],
      succeededAgents: [],
      skippedAgents: plan.skippedAgents,
      unsupportedConfigs: plan.unsupportedConfigs,
      failedInstallations,
      backupDir: null,
      manifestPath: plan.manifestPath,
      filesWritten: 0,
      elapsedMs: Date.now() - startedAt,
      rolledBack: true,
    };
  }
}
