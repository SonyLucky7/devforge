import path from 'node:path';
import * as p from '@clack/prompts';
import pc from 'picocolors';
import type { InstallOptions, InstallScope } from './types.js';
import { detectInstalledAgents } from './detect-agents.js';
import {
  getSkillPresets,
  loadAgentRegistry,
  loadSkillCatalog,
} from './compatibility.js';
import { createInstallPlan, executeInstall } from './install.js';
import { formatDisplayPath, getHomeDir } from './platform.js';

function handleCancel<T>(value: T | symbol): T {
  if (p.isCancel(value)) {
    p.cancel('Installation cancelled. No files were modified.');
    process.exit(0);
  }
  return value;
}

export async function runInteractiveInstaller(opts: {
  cwd: string;
  dryRun?: boolean;
}): Promise<void> {
  const cwd = path.resolve(opts.cwd);
  const homeDir = getHomeDir();
  const registry = loadAgentRegistry();
  const catalog = loadSkillCatalog();
  const presets = getSkillPresets(catalog);

  // =========================================================================
  // STEP 1: WELCOME
  // =========================================================================
  console.log('');
  p.intro(pc.bold(pc.cyan('UNIVERSAL AI CODING MASTER SKILL')));
  p.note(
    `${pc.bold('Your complete AI engineering toolkit.')}\n` +
      `One installation. Every development discipline.\n` +
      pc.dim(`Self-contained • ${catalog.modules.length} modular skills (incl. Brain) • 52 audited repos • Zero third-party scripts`),
    'Welcome to UACMS'
  );

  // =========================================================================
  // STEP 2: DETECT INSTALLED AI CODING AGENTS
  // =========================================================================
  const spinner = p.spinner();
  spinner.start('Detecting installed AI coding agents on this machine...');
  const detectionResults = detectInstalledAgents({ cwd, homeDir, registry });
  const detected = detectionResults.filter((d) => d.detected);
  spinner.stop(
    detected.length > 0
      ? `Detected ${pc.green(String(detected.length))} installed AI coding agent environment(s)`
      : 'No AI coding agent directories detected automatically (manual selection ready)'
  );

  if (detected.length > 0) {
    const lines = detected.map((d) => {
      const badge =
        d.agent.supportLevel === 'verified'
          ? pc.green('[verified]')
          : pc.yellow('[experimental]');
      return `• ${pc.bold(d.agent.name)} ${badge} ${pc.dim(`(${d.signals.slice(0, 2).join(', ')})`)}`;
    });
    p.note(lines.join('\n'), 'Auto-Detected AI Coding Agents');
  }

  // =========================================================================
  // STEP 3: LET THE USER SELECT AGENTS
  // =========================================================================
  const agentModeOptions: Array<{ value: string; label: string; hint?: string }> = [];
  if (detected.length > 0) {
    agentModeOptions.push({
      value: 'all-detected',
      label: `Install for all ${detected.length} detected agent(s) (Recommended)`,
      hint: detected.map((d) => d.agent.name).join(', '),
    });
  }
  agentModeOptions.push(
    {
      value: 'manual-select',
      label: 'Choose specific AI coding agents interactively',
      hint: 'Multi-select from all 14 supported agents',
    },
    {
      value: 'select-all',
      label: 'Select ALL verified AI coding agents',
      hint: `${registry.agents.filter((a) => a.supportLevel === 'verified').length} verified environments`,
    },
    {
      value: 'local-only',
      label: 'Skip agent integration — install master skill locally (./uacms)',
      hint: 'Portable local folder without modifying agent directories',
    }
  );

  const agentMode = handleCancel(
    await p.select({
      message: 'How would you like to configure AI coding agents?',
      options: agentModeOptions,
    })
  );

  let selectedAgentIds: string[] = [];
  let localOnly = false;

  if (agentMode === 'all-detected') {
    selectedAgentIds = detected.map((d) => d.agent.id);
  } else if (agentMode === 'select-all') {
    selectedAgentIds = registry.agents
      .filter((a) => a.supportLevel === 'verified')
      .map((a) => a.id);
  } else if (agentMode === 'local-only') {
    localOnly = true;
  } else {
    const chosen = handleCancel(
      await p.multiselect({
        message: 'Which AI coding agents do you want to configure? (Space to toggle, Enter to continue)',
        initialValues: detected.map((d) => d.agent.id),
        required: true,
        options: detectionResults.map((d) => ({
          value: d.agent.id,
          label: `${d.agent.name}${d.detected ? pc.green(' (detected)') : ''}`,
          hint: `${d.agent.supportLevel} • ${d.agent.projectSkillsDir}`,
        })),
      })
    );
    selectedAgentIds = chosen as string[];
  }

  // =========================================================================
  // STEP 4: INSTALLATION SCOPE
  // =========================================================================
  let scope: InstallScope = 'project';
  let customDir: string | undefined;

  if (!localOnly) {
    scope = handleCancel(
      await p.select({
        message: 'Where should UACMS be installed?',
        options: [
          {
            value: 'project',
            label: 'Current project only (Recommended)',
            hint: `Installs inside ${formatDisplayPath(cwd, cwd, homeDir)}`,
          },
          {
            value: 'global',
            label: 'Global installation for the current user',
            hint: 'Available across all projects on this machine',
          },
          {
            value: 'custom',
            label: 'Custom installation directory',
            hint: 'Specify an explicit target directory',
          },
        ],
      })
    ) as InstallScope;

    if (scope === 'custom') {
      customDir = handleCancel(
        await p.text({
          message: 'Enter custom installation directory path:',
          placeholder: path.join(cwd, 'my-uacms'),
          validate(value) {
            if (!value || !value.trim()) return 'Please provide a valid directory path.';
            return undefined;
          },
        })
      );
    }
  }

  // =========================================================================
  // STEP 5: ENGINEERING MODULES / INTERACTIVE SKILL SELECTION
  // =========================================================================
  const skillSelectionMode = handleCancel(
    await p.select({
      message: 'Which skills need to be installed? Select your UACMS module setup:',
      options: [
        {
          value: 'complete',
          label: `Install the complete UACMS library — all ${catalog.modules.length} skills (Recommended)`,
          hint: 'Full coverage across web, mobile, desktop, games, backend, DB, AI, security, QA, DevOps & context',
        },
        {
          value: 'custom-pick',
          label: 'Select individual skills to install right here in terminal',
          hint: `Pick exact modules from the ${catalog.modules.length}-skill list (core router always stays active)`,
        },
        {
          value: 'preset',
          label: 'Choose a curated engineering preset bundle',
          hint: 'Full-Stack Web, Mobile + Backend, Game Dev, AI & Security, or Core Essentials',
        },
      ],
    })
  );

  let selectedModuleIds: string[] = catalog.modules.map((m) => m.id);

  if (skillSelectionMode === 'preset') {
    const presetId = handleCancel(
      await p.select({
        message: 'Choose an engineering skill preset:',
        options: presets.map((pr) => ({
          value: pr.id,
          label: `${pr.name} (${pr.moduleIds.length} skills)`,
          hint: pr.description,
        })),
      })
    );
    const matched = presets.find((pr) => pr.id === presetId);
    selectedModuleIds = matched ? matched.moduleIds : selectedModuleIds;
  } else if (skillSelectionMode === 'custom-pick') {
    const picked = handleCancel(
      await p.multiselect({
        message: 'Select the UACMS engineering skills to install (Space to toggle, Enter to confirm):',
        initialValues: catalog.modules.map((m) => m.id),
        required: true,
        options: catalog.modules.map((m) => ({
          value: m.id,
          label: `[${m.tier.toUpperCase()}] ${m.name}`,
          hint: `${m.summary.slice(0, 74)}... (~${m.estimatedSizeKb}KB)`,
        })),
      })
    );
    selectedModuleIds = picked as string[];
  }

  let installCompanionRules = true;
  if (!localOnly && scope === 'project') {
    const hasCompanionAgent = selectedAgentIds.some((id) => {
      const a = registry.agents.find((x) => x.id === id);
      return a && a.adapterType !== 'skill-directory';
    });
    if (hasCompanionAgent) {
      installCompanionRules = handleCancel(
        await p.confirm({
          message:
            'Install companion rule pointers (e.g., .cursor/rules/uacms.mdc, delimited Copilot block) while preserving your existing rules?',
          initialValue: true,
        })
      );
    }
  }

  // =========================================================================
  // STEP 6: CONFIRM AND INSTALL
  // =========================================================================
  const installOptions: InstallOptions = {
    cwd,
    homeDir,
    scope,
    customDir,
    agentIds: selectedAgentIds,
    moduleIds: selectedModuleIds,
    localOnly,
    installCompanionRules,
    dryRun: opts.dryRun,
  };

  const plan = createInstallPlan(installOptions);

  const summaryLines = [
    `${pc.bold('Selected agents:')} ${
      localOnly
        ? 'Local master skill only (no agent integration)'
        : plan.selectedAgents
            .map((a) => `${a.name} (${a.supportLevel})`)
            .join(', ')
    }`,
    `${pc.bold('Installation scope:')} ${plan.scope}`,
    `${pc.bold('Installation paths:')}\n${plan.targets
      .map((t) => `  • ${formatDisplayPath(t.skillDir, cwd, homeDir)}  ${pc.dim(`[${t.agentIds.join(', ')}]`)}`)
      .join('\n')}`,
    ...(plan.companions.length > 0
      ? [
          `${pc.bold('Companion rule pointers:')}\n${plan.companions
            .map((c) => `  • ${formatDisplayPath(c.filePath, cwd, homeDir)} (${c.mode})`)
            .join('\n')}`,
        ]
      : []),
    `${pc.bold('Skills enabled:')} ${plan.enabledModules.length}/${catalog.modules.length} (${plan.enabledModules.map((m) => m.id).join(', ')})`,
    `${pc.bold('Required dependencies:')} None (100% portable pure Markdown skills)`,
    `${pc.bold('Estimated files & size:')} ${plan.estimatedFilesCount} files (~${plan.estimatedDiskKb} KB)`,
    `${pc.bold('Estimated install time:')} ${pc.cyan(plan.estimatedDurationLabel)} — ${pc.dim(plan.timeAdvisory)}`,
    `${pc.bold('External repositories to download:')} 0 (100% self-contained in UACMS)`,
    `${pc.bold('Security verification:')} ${
      plan.securityStatus.passed
        ? pc.green(plan.securityStatus.summary)
        : pc.red(plan.securityStatus.summary)
    }`,
    ...(opts.dryRun ? [pc.yellow('DRY-RUN MODE: No files will be modified on disk.')] : []),
  ];

  p.note(summaryLines.join('\n'), 'Installation Review');

  if (!plan.securityStatus.passed) {
    p.cancel(`Security pre-flight check failed: ${plan.securityStatus.summary}`);
    process.exit(1);
  }

  const confirmed = handleCancel(
    await p.confirm({
      message: opts.dryRun
        ? 'Proceed with dry-run simulation?'
        : 'Confirm and install UACMS with the settings above?',
      initialValue: true,
    })
  );

  if (!confirmed) {
    p.cancel('Installation cancelled by user. No files were changed.');
    return;
  }

  const installSpinner = p.spinner();
  installSpinner.start(
    opts.dryRun
      ? `Simulating installation (${plan.estimatedDurationLabel})...`
      : `Installing ${plan.enabledModules.length} skills atomically (${plan.estimatedDurationLabel})...`
  );
  const result = executeInstall(installOptions);
  const actualTime = `${(result.elapsedMs / 1000).toFixed(2)}s`;
  installSpinner.stop(
    result.failedInstallations.length === 0
      ? opts.dryRun
        ? `Dry-run simulation complete in ${actualTime}`
        : `Installed UACMS v${plan.version} (${result.filesWritten} managed files written in ${actualTime})`
      : 'Installation encountered errors (rolled back safely)'
  );

  // =========================================================================
  // STEP 7: INSTALLATION SUMMARY
  // =========================================================================
  const finalLines: string[] = [
    `${pc.green('✓')} ${pc.bold('Successful installations:')} ${
      result.succeededTargets.length > 0
        ? result.succeededTargets.map((t) => formatDisplayPath(t, cwd, homeDir)).join(', ')
        : 'None'
    }`,
    `${pc.bold('Configured agents:')} ${result.succeededAgents.join(', ') || 'None'}`,
    `${pc.bold('Actual install time:')} ${(result.elapsedMs / 1000).toFixed(2)}s (estimated: ${plan.estimatedDurationLabel})`,
    `${pc.bold('Skipped agents:')} ${
      result.skippedAgents.length > 0
        ? result.skippedAgents.map((s) => `${s.agentId} (${s.reason})`).join(', ')
        : 'None'
    }`,
    `${pc.bold('Unsupported configurations:')} ${
      result.unsupportedConfigs.length > 0
        ? result.unsupportedConfigs.map((u) => `${u.agentId} (${u.reason})`).join(', ')
        : 'None'
    }`,
    `${pc.bold('Failed installations:')} ${
      result.failedInstallations.length > 0
        ? result.failedInstallations.map((f) => `${f.target}: ${f.error}`).join('; ')
        : 'None'
    }`,
    ...(result.backupDir
      ? [`${pc.bold('Safety backup created:')} ${formatDisplayPath(result.backupDir, cwd, homeDir)}`]
      : []),
    '',
    pc.bold('Next steps:'),
    `  • ${pc.cyan('Invoke skill:')} Ask your AI coding agent any software task (or explicitly reference "Use UACMS")`,
    `  • ${pc.cyan('Test router:')}  npx universal-ai-coding route "Build a Next.js e-commerce app"`,
    `  • ${pc.cyan('Update:')}       npx universal-ai-coding update --scope ${scope}`,
    `  • ${pc.cyan('Uninstall:')}    npx universal-ai-coding uninstall --scope ${scope}`,
  ];

  p.note(finalLines.join('\n'), 'Installation Summary');
  p.outro(
    result.failedInstallations.length === 0
      ? pc.green('UACMS is ready. Happy engineering!')
      : pc.red('Installation failed and was safely rolled back.')
  );
}
