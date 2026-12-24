import fs from 'node:fs';
import path from 'node:path';
import type { AgentDefinition } from '../../installer/types.js';
import { getPackageRoot } from '../../installer/platform.js';

export const MANAGED_BLOCK_START_PREFIX = '<!-- UACMS:START';
export const MANAGED_BLOCK_END = '<!-- UACMS:END -->';

const MANAGED_BLOCK_REGEX = /<!-- UACMS:START[^\n]*-->[\s\S]*?<!-- UACMS:END -->\r?\n?/g;

function renderTemplate(
  templateName: string,
  vars: Record<string, string>,
  packageRoot?: string
): string {
  const root = getPackageRoot(packageRoot);
  const templatePath = path.join(root, 'agents', 'templates', templateName);
  let text = fs.readFileSync(templatePath, 'utf8');
  for (const [key, value] of Object.entries(vars)) {
    text = text.replaceAll(`{{${key}}}`, value);
  }
  return text;
}

export function renderCompanionContent(
  agent: AgentDefinition,
  opts: { skillPath: string; version: string; modulesCount: number; packageRoot?: string }
): { mode: 'file' | 'managed-block'; content: string } | null {
  const vars = {
    SKILL_PATH: opts.skillPath.replace(/\\/g, '/'),
    VERSION: opts.version,
    MODULES_COUNT: String(opts.modulesCount),
  };

  switch (agent.adapterType) {
    case 'skill-directory-plus-mdc':
      return {
        mode: 'file',
        content: renderTemplate('cursor-rule.mdc', vars, opts.packageRoot),
      };
    case 'skill-directory-plus-managed-block':
      return {
        mode: 'managed-block',
        content: renderTemplate('copilot-instructions.md', vars, opts.packageRoot),
      };
    case 'skill-directory-plus-rule-file':
      return {
        mode: 'file',
        content: renderTemplate('agents-md-pointer.md', vars, opts.packageRoot),
      };
    case 'skill-directory':
    default:
      return null;
  }
}

/**
 * Idempotently upsert a delimited UACMS managed block into a user instruction file
 * without disturbing any content outside the UACMS markers.
 */
export function upsertManagedBlock(existingContent: string, blockContent: string): string {
  const normalizedBlock = blockContent.trimEnd() + '\n';
  if (MANAGED_BLOCK_REGEX.test(existingContent)) {
    return existingContent.replace(MANAGED_BLOCK_REGEX, normalizedBlock);
  }
  if (!existingContent.trim()) {
    return normalizedBlock;
  }
  const separator = existingContent.endsWith('\n\n')
    ? ''
    : existingContent.endsWith('\n')
      ? '\n'
      : '\n\n';
  return `${existingContent}${separator}${normalizedBlock}`;
}

/**
 * Strip ONLY the UACMS managed block from an instruction file, preserving all user content.
 */
export function removeManagedBlock(existingContent: string): {
  updatedContent: string;
  removed: boolean;
  isEmptyAfterRemoval: boolean;
} {
  if (!MANAGED_BLOCK_REGEX.test(existingContent)) {
    return {
      updatedContent: existingContent,
      removed: false,
      isEmptyAfterRemoval: existingContent.trim().length === 0,
    };
  }
  const stripped = existingContent.replace(MANAGED_BLOCK_REGEX, '').replace(/\n{3,}/g, '\n\n').trim();
  return {
    updatedContent: stripped ? `${stripped}\n` : '',
    removed: true,
    isEmptyAfterRemoval: stripped.length === 0,
  };
}
