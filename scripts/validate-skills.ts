import fs from 'node:fs';
import path from 'node:path';
import pc from 'picocolors';
import { getPackageRoot } from '../installer/platform.js';
import { loadAgentRegistry, loadSkillCatalog } from '../installer/compatibility.js';
import { estimateTokensHeuristic } from '../installer/router.js';

interface ValidationError {
  file: string;
  message: string;
}

function parseFrontmatter(raw: string): { fields: Record<string, string>; body: string } | null {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return null;
  const fmBlock = match[1] ?? '';
  const body = match[2] ?? '';
  const fields: Record<string, string> = {};
  for (const line of fmBlock.split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (kv && kv[1]) {
      fields[kv[1]] = (kv[2] ?? '').trim().replace(/^["']|["']$/g, '');
    }
  }
  return { fields, body };
}

export function validateSkillsRepository(packageRoot?: string): {
  valid: boolean;
  checkedSkills: number;
  errors: ValidationError[];
} {
  const root = getPackageRoot(packageRoot);
  const errors: ValidationError[] = [];
  let checkedSkills = 0;

  // 1. Validate agent-registry.json & skills/catalog.json via Zod
  try {
    loadAgentRegistry(root);
  } catch (err) {
    errors.push({
      file: 'agents/agent-registry.json',
      message: `Schema validation failed: ${err instanceof Error ? err.message : String(err)}`,
    });
  }

  let catalog;
  try {
    catalog = loadSkillCatalog(root);
  } catch (err) {
    errors.push({
      file: 'skills/catalog.json',
      message: `Schema validation failed: ${err instanceof Error ? err.message : String(err)}`,
    });
    return { valid: false, checkedSkills: 0, errors };
  }

  // 2. Validate root SKILL.md
  const rootSkillPath = path.join(root, 'SKILL.md');
  if (!fs.existsSync(rootSkillPath)) {
    errors.push({ file: 'SKILL.md', message: 'Missing root SKILL.md' });
  } else {
    checkedSkills++;
    const raw = fs.readFileSync(rootSkillPath, 'utf8');
    const parsed = parseFrontmatter(raw);
    if (!parsed) {
      errors.push({ file: 'SKILL.md', message: 'Missing or invalid YAML frontmatter' });
    } else {
      if (parsed.fields.name !== 'uacms') {
        errors.push({ file: 'SKILL.md', message: `Expected name "uacms", got "${parsed.fields.name}"` });
      }
      if (!parsed.fields.description || !parsed.fields.description.startsWith('Use when')) {
        errors.push({ file: 'SKILL.md', message: 'Description must start with "Use when"' });
      }
      if ((parsed.fields.description?.length ?? 0) > 1024) {
        errors.push({ file: 'SKILL.md', message: 'Description exceeds 1024-character AgentSkills limit' });
      }
      const tokens = estimateTokensHeuristic(raw);
      if (tokens > 2200) {
        errors.push({
          file: 'SKILL.md',
          message: `Root SKILL.md is too large (~${tokens} tokens > 2200 budget); move details to core/ or references/`,
        });
      }
    }
  }

  // 3. Validate required core engine files
  const requiredCore = [
    'master-router.md',
    'task-classifier.md',
    'context-manager.md',
    'skill-loader.md',
    'workflow-engine.md',
    'verification-engine.md',
    'engineering-principles.md',
    'multi-agent-orchestration.md',
  ];
  for (const cf of requiredCore) {
    if (!fs.existsSync(path.join(root, 'core', cf))) {
      errors.push({ file: `core/${cf}`, message: 'Missing required core engine document' });
    }
  }

  // 4. Validate every catalog skill + check no orphan skill directories exist
  const skillsDir = path.join(root, 'skills');
  const diskDirs = fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
  const catalogIds = catalog.modules.map((m) => m.id).sort();

  for (const dirName of diskDirs) {
    if (!catalogIds.includes(dirName)) {
      errors.push({ file: `skills/${dirName}`, message: 'Skill folder missing from skills/catalog.json' });
    }
  }

  for (const mod of catalog.modules) {
    const rel = `skills/${mod.id}/SKILL.md`;
    const full = path.join(root, rel);
    if (!fs.existsSync(full)) {
      errors.push({ file: rel, message: 'Catalog module missing SKILL.md on disk' });
      continue;
    }
    checkedSkills++;
    const raw = fs.readFileSync(full, 'utf8');
    const parsed = parseFrontmatter(raw);
    if (!parsed) {
      errors.push({ file: rel, message: 'Missing or invalid YAML frontmatter' });
      continue;
    }
    if (parsed.fields.name !== mod.id) {
      errors.push({ file: rel, message: `Frontmatter name "${parsed.fields.name}" must match folder "${mod.id}"` });
    }
    if (!/^[a-z0-9-]+$/.test(parsed.fields.name || '') || (parsed.fields.name?.length ?? 0) > 64) {
      errors.push({ file: rel, message: 'Invalid AgentSkills name format (must be <=64 lowercase alphanumeric + hyphens)' });
    }
    if (!parsed.fields.description || !parsed.fields.description.startsWith('Use when')) {
      errors.push({ file: rel, message: 'Description must start with "Use when"' });
    }
    if ((parsed.fields.description?.length ?? 0) > 1024) {
      errors.push({ file: rel, message: 'Description exceeds 1024-character AgentSkills limit' });
    }
    if (parsed.body.trim().length < 250) {
      errors.push({ file: rel, message: 'Skill body is too thin (<250 chars); must contain substantive engineering guidance' });
    }
    const tokens = estimateTokensHeuristic(raw);
    if (tokens > 1800) {
      errors.push({
        file: rel,
        message: `Skill module exceeds progressive-disclosure token budget (~${tokens} > 1800); offload deep tables to references/`,
      });
    }

    // Check every referenced file exists
    for (const refPath of mod.references) {
      if (!fs.existsSync(path.join(root, refPath))) {
        errors.push({ file: rel, message: `Referenced guide not found: "${refPath}"` });
      }
    }
  }

  return {
    valid: errors.length === 0,
    checkedSkills,
    errors,
  };
}

if (import.meta.url === `file:///${process.argv[1]?.replace(/\\/g, '/')}` || process.argv[1]?.endsWith('validate-skills.ts')) {
  const res = validateSkillsRepository();
  if (res.valid) {
    console.log(pc.green(`✓ Skill validation passed (${res.checkedSkills} skills verified, 0 errors)`));
  } else {
    console.error(pc.red(`✗ Skill validation failed with ${res.errors.length} error(s):`));
    for (const e of res.errors) {
      console.error(pc.red(`  - ${e.file}: ${e.message}`));
    }
    process.exit(1);
  }
}
