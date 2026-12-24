#!/usr/bin/env node
import path from 'node:path';
import { Command } from 'commander';
import pc from 'picocolors';
import type { InstallScope } from './types.js';
import {
  getSkillPresets,
  loadAgentRegistry,
  loadPackageVersion,
  loadSkillCatalog,
} from './compatibility.js';
import { detectInstalledAgents } from './detect-agents.js';
import { createInstallPlan, executeInstall } from './install.js';
import { executeUninstall } from './uninstall.js';
import { checkUpdateStatus, executeUpdate, rollbackUpdate } from './update.js';
import { routeTask } from './router.js';
import { auditSkillPackage, verifyChecksums } from './security.js';
import { runInteractiveInstaller } from './select-agents.js';
import { formatDisplayPath, getHomeDir, getPackageRoot } from './platform.js';

const program = new Command();
const version = loadPackageVersion();

program
  .name('universal-ai-coding')
  .description(
    'Universal AI Coding Master Skill (UACMS) — One installation. One master skill. Multiple AI agents.'
  )
  .version(version);

program
  .command('install')
  .description('Install UACMS interactively or via CLI flags')
  .option('--agents <ids>', 'Comma-separated agent IDs (e.g. claude-code,antigravity,cursor)')
  .option('--all-detected', 'Automatically install for all detected agents')
  .option('--all', 'Install for all verified agents')
  .option('--local-only', 'Skip agent integration and install master skill locally in ./uacms')
  .option('--scope <scope>', 'Installation scope: project | global | custom', 'project')
  .option('--dir <path>', 'Custom target directory (used when --scope custom)')
  .option('--modules <ids>', 'Comma-separated skill module IDs to install')
  .option('--preset <id>', 'Curated skill preset (complete, fullstack-web, mobile-backend, game-dev, ai-security, core-only)')
  .option('--no-companion-rules', 'Skip companion rule files (.cursor/rules, Copilot block, etc.)')
  .option('--dry-run', 'Preview all operations without writing to disk')
  .option('-y, --yes', 'Non-interactive mode (accept defaults / provided flags without prompts)')
  .action(async (opts) => {
    const cwd = process.cwd();
    const homeDir = getHomeDir();
    const isNonInteractive = Boolean(
      opts.yes || opts.agents || opts.allDetected || opts.all || opts.localOnly
    );

    if (!isNonInteractive && process.stdin.isTTY && process.stdout.isTTY) {
      await runInteractiveInstaller({ cwd, dryRun: Boolean(opts.dryRun) });
      return;
    }

    const registry = loadAgentRegistry();
    const catalog = loadSkillCatalog();
    const scope = (opts.scope || 'project') as InstallScope;

    let agentIds: string[] = [];
    if (opts.localOnly) {
      agentIds = [];
    } else if (opts.agents) {
      agentIds = String(opts.agents)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (opts.all) {
      agentIds = registry.agents
        .filter((a) => a.supportLevel === 'verified')
        .map((a) => a.id);
    } else {
      const detected = detectInstalledAgents({ cwd, homeDir, registry }).filter((d) => d.detected);
      agentIds =
        detected.length > 0
          ? detected.map((d) => d.agent.id)
          : ['universal'];
    }

    let moduleIds = catalog.modules.map((m) => m.id);
    if (opts.modules) {
      moduleIds = String(opts.modules)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (opts.preset) {
      const preset = getSkillPresets(catalog).find((p) => p.id === opts.preset);
      if (!preset) {
        console.error(pc.red(`Unknown preset "${opts.preset}".`));
        process.exit(1);
      }
      moduleIds = preset.moduleIds;
    }

    const plan = createInstallPlan({
      cwd,
      homeDir,
      scope,
      customDir: opts.dir,
      agentIds,
      moduleIds,
      localOnly: Boolean(opts.localOnly),
      installCompanionRules: opts.companionRules !== false,
      dryRun: Boolean(opts.dryRun),
    });

    const result = executeInstall({
      cwd,
      homeDir,
      scope,
      customDir: opts.dir,
      agentIds,
      moduleIds,
      localOnly: Boolean(opts.localOnly),
      installCompanionRules: opts.companionRules !== false,
      dryRun: Boolean(opts.dryRun),
    });

    console.log(pc.bold(pc.cyan(`\nUACMS v${plan.version} ${opts.dryRun ? '(DRY RUN)' : 'INSTALLED'}`)));
    console.log(`Agents:   ${result.succeededAgents.join(', ') || 'None'}`);
    console.log(
      `Targets:  ${result.succeededTargets.map((t) => formatDisplayPath(t, cwd, homeDir)).join(', ')}`
    );
    console.log(`Skills:   ${plan.enabledModules.length}/${catalog.modules.length}`);
    console.log(`Est Time: ${plan.estimatedDurationLabel} (${plan.timeAdvisory})`);
    console.log(`Elapsed:  ${(result.elapsedMs / 1000).toFixed(2)}s (${result.filesWritten} files written)`);
    console.log(`Security: ${plan.securityStatus.summary}`);
    if (result.unsupportedConfigs.length > 0) {
      console.log(
        pc.yellow(
          `Unsupported: ${result.unsupportedConfigs.map((u) => `${u.agentId} (${u.reason})`).join(', ')}`
        )
      );
    }
    if (result.failedInstallations.length > 0) {
      console.error(pc.red(`Failures: ${JSON.stringify(result.failedInstallations)}`));
      process.exit(1);
    }
  });

program
  .command('uninstall')
  .description('Cleanly remove UACMS-managed files while preserving all user-created files')
  .option('--scope <scope>', 'Scope to uninstall: project | global | custom', 'project')
  .option('--dir <path>', 'Custom installation directory (when --scope custom)')
  .option('--local-only', 'Uninstall local-only ./uacms installation')
  .option('--dry-run', 'Preview files that would be removed without deleting anything')
  .action((opts) => {
    const res = executeUninstall({
      cwd: process.cwd(),
      scope: (opts.scope || 'project') as InstallScope,
      customDir: opts.dir,
      localOnly: Boolean(opts.localOnly),
      dryRun: Boolean(opts.dryRun),
    });

    if (!res.found) {
      console.log(pc.yellow(`No UACMS installation manifest found at ${res.manifestPath}.`));
      return;
    }
    console.log(pc.bold(opts.dryRun ? 'UACMS Uninstall (Dry Run)' : 'UACMS Uninstalled Safely'));
    console.log(`Removed managed files:  ${res.removedFiles.length}`);
    console.log(`Cleaned managed blocks: ${res.cleanedBlocks.length}`);
    console.log(`Preserved user files:   ${res.preservedUserFiles.length}`);
    if (res.preservedUserFiles.length > 0) {
      for (const f of res.preservedUserFiles) {
        console.log(pc.dim(`  preserved: ${f}`));
      }
    }
  });

program
  .command('update')
  .description('Check for UACMS updates, inspect local modifications, update, or rollback')
  .option('--scope <scope>', 'Installation scope: project | global | custom', 'project')
  .option('--dir <path>', 'Custom installation directory')
  .option('--local-only', 'Target local-only ./uacms installation')
  .option('--check', 'Inspect status and local diffs without modifying files')
  .option('--remote', 'Also check latest published version on registry.npmjs.org (HTTPS-only)')
  .option('--force', 'Update even if local managed files were edited (creates safety backup first)')
  .option('--rollback <backupDir>', 'Restore files from a previous UACMS backup directory')
  .option('--dry-run', 'Simulate update without modifying disk')
  .action(async (opts) => {
    if (opts.rollback) {
      const rb = rollbackUpdate(path.resolve(opts.rollback));
      console.log(
        pc.green(
          `Rollback complete: restored ${rb.restored} file(s), removed ${rb.removedCreated} newly created file(s).`
        )
      );
      return;
    }

    const res = await executeUpdate({
      cwd: process.cwd(),
      scope: (opts.scope || 'project') as InstallScope,
      customDir: opts.dir,
      localOnly: Boolean(opts.localOnly),
      checkOnly: Boolean(opts.check),
      checkRemoteRegistry: Boolean(opts.remote),
      force: Boolean(opts.force),
      dryRun: Boolean(opts.dryRun),
    });

    if (!res.status.found) {
      console.log(pc.yellow(`No UACMS installation found at ${res.status.manifestPath}.`));
      return;
    }

    console.log(pc.bold('UACMS Update Status'));
    console.log(`Installed version:   v${res.status.installedVersion}`);
    console.log(`Local package:       v${res.status.availableLocalVersion}`);
    if (res.status.remoteLatestVersion !== undefined) {
      console.log(`Remote npm latest:   ${res.status.remoteLatestVersion ?? 'unavailable/unpublished'}`);
    }
    console.log(`Intact files:        ${res.status.intactFilesCount}`);
    console.log(`Locally modified:    ${res.status.locallyModifiedFiles.length}`);
    console.log(`Missing files:       ${res.status.missingFiles.length}`);

    if (res.blockedByLocalChanges) {
      console.log(
        pc.yellow(
          '\nUpdate paused: local modifications detected. Inspect changed files above or re-run with --force (a full backup will be created automatically).'
        )
      );
      for (const f of res.status.locallyModifiedFiles) {
        console.log(pc.dim(`  modified: ${f}`));
      }
      process.exitCode = 2;
      return;
    }

    if (res.updated) {
      console.log(pc.green(`\n✓ Updated UACMS cleanly to v${res.status.availableLocalVersion}.`));
      if (res.backupDir) console.log(pc.dim(`  Backup saved at: ${res.backupDir}`));
    }
  });

program
  .command('status')
  .description('Show detected AI agents and UACMS installation integrity')
  .option('--scope <scope>', 'Scope to inspect: project | global | custom', 'project')
  .option('--dir <path>', 'Custom directory')
  .action(async (opts) => {
    const cwd = process.cwd();
    const detected = detectInstalledAgents({ cwd }).filter((d) => d.detected);
    const status = await checkUpdateStatus({
      cwd,
      scope: (opts.scope || 'project') as InstallScope,
      customDir: opts.dir,
    });

    console.log(pc.bold(pc.cyan(`\nUACMS v${version} Status`)));
    console.log(
      `Detected AI agents (${detected.length}): ${
        detected.length > 0 ? detected.map((d) => d.agent.name).join(', ') : 'None'
      }`
    );
    if (!status.found || !status.manifest) {
      console.log(pc.yellow(`Installation (${opts.scope}): Not installed at ${status.manifestPath}`));
    } else {
      console.log(pc.green(`Installation (${opts.scope}): v${status.installedVersion}`));
      console.log(`Configured agents: ${status.manifest.agents.join(', ')}`);
      console.log(`Enabled skills:    ${status.manifest.modules.length}`);
      console.log(`Intact files:      ${status.intactFilesCount}/${status.manifest.managedFiles.length}`);
      if (status.locallyModifiedFiles.length > 0) {
        console.log(pc.yellow(`Locally modified:  ${status.locallyModifiedFiles.length}`));
      }
    }
  });

program
  .command('route <task...>')
  .description('Run the UACMS intelligent skill router on a task description')
  .option('--json', 'Output machine-readable JSON')
  .action((taskParts: string[], opts) => {
    const prompt = taskParts.join(' ');
    const result = routeTask(prompt);
    if (opts.json) {
      console.log(JSON.stringify(result, null, 2));
      return;
    }
    console.log(pc.bold(pc.cyan(`\nUACMS Route — ${result.tier} (${result.tierLabel})`)));
    console.log(`${pc.bold('Task:')} ${result.prompt}`);
    console.log(
      `${pc.bold('Selected Skills:')} ${result.modules.map((m) => m.id).join(', ')}`
    );
    console.log(
      `${pc.bold('On-Demand References:')} ${result.references.join(', ') || 'None'}`
    );
    console.log(
      `${pc.bold('Est. Skill Context:')} ~${result.estimatedSkillTokens} tokens (${pc.green(
        `${result.tokenSavingsPercent}% saved`
      )} vs ~${result.estimatedMonolithTokens} monolith)`
    );
    console.log(
      `${pc.bold('Multi-Agent:')} ${result.multiAgentRecommended ? 'Recommended' : 'Single-Agent'} (${result.recommendedRoles.join(', ')})`
    );
    if (result.phasedPlan) {
      console.log(pc.bold('\nPhased Loading Plan:'));
      for (const ph of result.phasedPlan) {
        console.log(`  • ${ph.phase}: ${ph.modules.join(', ')}`);
      }
    }
  });

program
  .command('list-agents')
  .description('List all supported AI coding agents, compatibility tiers, and local detection')
  .action(() => {
    const detected = detectInstalledAgents({ cwd: process.cwd() });
    console.log(pc.bold(pc.cyan(`\nUACMS Agent Capability Registry (${detected.length} agents)\n`)));
    for (const d of detected) {
      const badge =
        d.agent.supportLevel === 'verified'
          ? pc.green('verified    ')
          : pc.yellow('experimental');
      const found = d.detected ? pc.green('● detected') : pc.dim('○ not found');
      console.log(
        `${d.agent.id.padEnd(18)} ${badge}  ${found.padEnd(20)}  project:${d.agent.projectSkillsDir.padEnd(18)}  global:${d.agent.globalSkillsDir ?? 'n/a'}`
      );
    }
  });

program
  .command('list-skills')
  .description('List all 32 modular engineering skills (Brain + Human Craft + Visual QA + 5 workflow/eval skills + Editorial + 23 domains)')
  .action(() => {
    const catalog = loadSkillCatalog();
    console.log(pc.bold(pc.cyan(`\nUACMS Skill Catalog (${catalog.modules.length} modules)\n`)));
    for (const m of catalog.modules) {
      console.log(
        `${m.id.padEnd(32)} [${m.tier.padEnd(14)}] ~${String(m.estimatedTokens).padStart(4)} tok  ${pc.dim(m.summary)}`
      );
    }
  });

program
  .command('audit')
  .description('Run UACMS security and checksum integrity audit')
  .action(() => {
    const root = getPackageRoot();
    const report = auditSkillPackage(root);
    const checksums = verifyChecksums(root);
    console.log(pc.bold(pc.cyan('\nUACMS Security & Integrity Audit')));
    console.log(`Scanned inert files: ${report.scannedFiles}`);
    console.log(`Security findings:   ${report.findings.length}`);
    console.log(
      `Checksums:           ${checksums.valid ? pc.green(`VALID (${checksums.checked} files)`) : pc.yellow(`UNVERIFIED/MISMATCH (${checksums.mismatches.length} mismatch, ${checksums.missing.length} missing)`)}`
    );
    for (const f of report.findings) {
      console.log(pc.red(`  [${f.severity.toUpperCase()}] ${f.file}:${f.line ?? 0} — ${f.message}`));
    }
    if (!report.passed) process.exit(1);
  });

program.parseAsync(process.argv).catch((err) => {
  console.error(pc.red(err instanceof Error ? err.message : String(err)));
  process.exit(1);
});
