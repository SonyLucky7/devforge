import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import pc from 'picocolors';
import { loadAgentRegistry, loadSkillCatalog } from '../installer/compatibility.js';
import { executeInstall } from '../installer/install.js';
import { executeUninstall } from '../installer/uninstall.js';
import { getPackageRoot } from '../installer/platform.js';

function runCompatibilitySuite(): void {
  const root = getPackageRoot();
  const registry = loadAgentRegistry(root);
  const catalog = loadSkillCatalog(root);
  const sampleModules = catalog.modules.slice(0, 4).map((m) => m.id);
  let passed = 0;

  for (const agent of registry.agents) {
    const tmpProject = fs.mkdtempSync(path.join(os.tmpdir(), `uacms-compat-${agent.id}-`));
    const tmpHome = fs.mkdtempSync(path.join(os.tmpdir(), `uacms-home-${agent.id}-`));

    try {
      // Seed user-owned file to ensure zero clobbering
      const userReadme = path.join(tmpProject, 'USER_CUSTOM.md');
      fs.writeFileSync(userReadme, '# User Owned File\nDo not delete.\n');

      // 1. Project-scope install
      const res1 = executeInstall({
        cwd: tmpProject,
        homeDir: tmpHome,
        scope: 'project',
        agentIds: [agent.id],
        moduleIds: sampleModules,
        installCompanionRules: true,
        packageRoot: root,
      });
      if (res1.failedInstallations.length > 0 || !res1.succeededAgents.includes(agent.id)) {
        throw new Error(`Project install failed for ${agent.id}`);
      }

      // 2. Verify SKILL.md installed and idempotent re-run succeeds
      const skillDir = res1.succeededTargets[0]!;
      if (!fs.existsSync(path.join(skillDir, 'SKILL.md'))) {
        throw new Error(`Missing SKILL.md after install for ${agent.id}`);
      }
      const userNoteInsideSkill = path.join(skillDir, 'MY_PERSONAL_NOTE.md');
      fs.writeFileSync(userNoteInsideSkill, 'Keep me safe!\n');

      const res2 = executeInstall({
        cwd: tmpProject,
        homeDir: tmpHome,
        scope: 'project',
        agentIds: [agent.id],
        moduleIds: sampleModules,
        installCompanionRules: true,
        packageRoot: root,
      });
      if (res2.failedInstallations.length > 0) {
        throw new Error(`Idempotent re-install failed for ${agent.id}`);
      }

      // 3. Uninstall and confirm user files preserved
      const unres = executeUninstall({
        cwd: tmpProject,
        homeDir: tmpHome,
        scope: 'project',
      });
      if (!unres.found) {
        throw new Error(`Uninstall failed to find manifest for ${agent.id}`);
      }
      if (!fs.existsSync(userReadme) || !fs.existsSync(userNoteInsideSkill)) {
        throw new Error(`User file was unexpectedly deleted during uninstall for ${agent.id}`);
      }

      // 4. Global-scope install & uninstall
      if (agent.globalSkillsDir) {
        const gres = executeInstall({
          cwd: tmpProject,
          homeDir: tmpHome,
          scope: 'global',
          agentIds: [agent.id],
          moduleIds: sampleModules,
          packageRoot: root,
        });
        if (gres.failedInstallations.length > 0) {
          throw new Error(`Global install failed for ${agent.id}`);
        }
        const gunres = executeUninstall({
          cwd: tmpProject,
          homeDir: tmpHome,
          scope: 'global',
        });
        if (!gunres.found) {
          throw new Error(`Global uninstall failed for ${agent.id}`);
        }
      }

      passed++;
      console.log(pc.green(`  ✓ ${agent.id.padEnd(18)} [${agent.supportLevel}] project + idempotent + global + safe uninstall`));
    } finally {
      fs.rmSync(tmpProject, { recursive: true, force: true });
      fs.rmSync(tmpHome, { recursive: true, force: true });
    }
  }

  console.log(pc.bold(pc.green(`\n✓ Compatibility test suite passed for all ${passed}/${registry.agents.length} AI coding agents!`)));
}

runCompatibilitySuite();
