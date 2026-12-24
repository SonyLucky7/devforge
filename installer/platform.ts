import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import type { AgentDefinition, InstallScope } from './types.js';

/**
 * Resolve the UACMS repository/package root reliably from both TS source (`installer/`)
 * and compiled JS (`dist/installer/`).
 */
export function getPackageRoot(explicitRoot?: string): string {
  if (explicitRoot) return path.resolve(explicitRoot);
  const currentFile = fileURLToPath(import.meta.url);
  let cursor = path.dirname(currentFile);
  for (let i = 0; i < 6; i++) {
    const pkgPath = path.join(cursor, 'package.json');
    const skillPath = path.join(cursor, 'SKILL.md');
    if (fs.existsSync(pkgPath) && fs.existsSync(skillPath)) {
      return cursor;
    }
    const parent = path.dirname(cursor);
    if (parent === cursor) break;
    cursor = parent;
  }
  return path.resolve(path.dirname(currentFile), '..');
}

export function getHomeDir(overrideHome?: string): string {
  return path.resolve(overrideHome || os.homedir());
}

/**
 * Expand a leading `~/` or `~\` prefix against `homeDir`.
 * Leaves `~other` untouched so foreign user paths are never mis-expanded.
 */
export function expandHome(inputPath: string, homeDir: string = getHomeDir()): string {
  if (inputPath === '~') return homeDir;
  if (inputPath.startsWith('~/') || inputPath.startsWith('~\\')) {
    return path.join(homeDir, ...inputPath.slice(2).split(/[/\\]+/));
  }
  return inputPath;
}

/**
 * Resolve the skill installation parent directory for a specific agent & scope.
 */
export function resolveAgentSkillsBaseDir(
  agent: AgentDefinition,
  scope: InstallScope,
  opts: { cwd: string; homeDir?: string; customDir?: string; env?: NodeJS.ProcessEnv }
): string | null {
  const home = getHomeDir(opts.homeDir);
  const env = opts.env ?? process.env;

  if (scope === 'custom') {
    if (!opts.customDir) return null;
    return path.resolve(expandHome(opts.customDir, home));
  }

  if (scope === 'project') {
    return path.resolve(opts.cwd, agent.projectSkillsDir);
  }

  // Global scope
  if (agent.globalEnvOverride) {
    const override = env[agent.globalEnvOverride.envVar]?.trim();
    if (override) {
      return path.resolve(expandHome(override, home), agent.globalEnvOverride.suffix);
    }
  }
  if (!agent.globalSkillsDir) return null;
  return path.resolve(expandHome(agent.globalSkillsDir, home));
}

/**
 * Reject null bytes, traversal escapes, or paths resolving outside `rootDir`.
 */
export function assertPathInsideRoot(targetPath: string, rootDir: string): string {
  if (targetPath.includes('\0') || rootDir.includes('\0')) {
    throw new Error('Security violation: null byte detected in filesystem path');
  }
  const resolvedRoot = path.resolve(rootDir);
  const resolvedTarget = path.resolve(targetPath);
  const rel = path.relative(resolvedRoot, resolvedTarget);
  const isSame = rel === '';
  const escapes = rel.startsWith('..') || path.isAbsolute(rel);
  if (!isSame && escapes) {
    throw new Error(
      `Security violation: path "${resolvedTarget}" escapes authorized root "${resolvedRoot}"`
    );
  }
  return resolvedTarget;
}

/**
 * Walk every existing ancestor from `rootDir` down to `targetPath` and verify
 * that no symlink points outside `rootDir`.
 */
export function assertNoSymlinkEscape(targetPath: string, rootDir: string): void {
  const resolvedRoot = path.resolve(rootDir);
  const resolvedTarget = assertPathInsideRoot(targetPath, resolvedRoot);
  const realRoot = fs.existsSync(resolvedRoot) ? fs.realpathSync(resolvedRoot) : resolvedRoot;

  const rel = path.relative(resolvedRoot, resolvedTarget);
  if (!rel) return;

  const segments = rel.split(path.sep).filter(Boolean);
  let cursor = resolvedRoot;

  for (const seg of segments) {
    cursor = path.join(cursor, seg);
    if (!fs.existsSync(cursor)) {
      // Check if it's a dangling symlink using lstatSync
      try {
        const lstat = fs.lstatSync(cursor);
        if (lstat.isSymbolicLink()) {
          throw new Error(`Security violation: dangling symlink blocked at "${cursor}"`);
        }
      } catch (err) {
        if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
          break;
        }
        throw err;
      }
      break;
    }
    const lstat = fs.lstatSync(cursor);
    if (lstat.isSymbolicLink()) {
      const realCursor = fs.realpathSync(cursor);
      const realRel = path.relative(realRoot, realCursor);
      if (realRel.startsWith('..') || path.isAbsolute(realRel)) {
        throw new Error(
          `Security violation: symlink "${cursor}" targets "${realCursor}" outside authorized root "${realRoot}"`
        );
      }
    }
  }
}

/**
 * Atomic file write using a temp file in the same directory + rename.
 * Preserves parent directories and prevents partial/corrupt files on crash.
 */
export function atomicWriteFile(filePath: string, content: string | Buffer): void {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
  const tempPath = path.join(
    dir,
    `.uacms-tmp-${process.pid}-${crypto.randomBytes(6).toString('hex')}`
  );
  try {
    fs.writeFileSync(tempPath, content);
    fs.renameSync(tempPath, filePath);
  } catch (err) {
    try {
      if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
    } catch {
      // ignore cleanup error
    }
    throw err;
  }
}

/**
 * Safe cross-platform PATH check without invoking any shell command.
 */
export function isCommandOnPath(command: string, env: NodeJS.ProcessEnv = process.env): boolean {
  if (!command || /[\\/\s;&|<>`$]/.test(command)) return false;
  const pathEnv = env.PATH || env.Path || '';
  if (!pathEnv) return false;
  const dirs = pathEnv.split(path.delimiter).filter(Boolean);
  const isWin = process.platform === 'win32';
  const exts = isWin
    ? (env.PATHEXT || '.EXE;.CMD;.BAT;.COM').split(';').filter(Boolean)
    : [''];

  for (const dir of dirs) {
    for (const ext of exts) {
      const candidate = path.join(dir, isWin ? `${command}${ext}` : command);
      try {
        const stat = fs.statSync(candidate);
        if (stat.isFile()) return true;
      } catch {
        // continue scanning PATH
      }
    }
  }
  return false;
}

export function formatDisplayPath(targetPath: string, cwd: string, homeDir: string): string {
  const resolved = path.resolve(targetPath);
  const relCwd = path.relative(cwd, resolved);
  if (relCwd && !relCwd.startsWith('..') && !path.isAbsolute(relCwd)) {
    return `./${relCwd.replace(/\\/g, '/')}`;
  }
  const relHome = path.relative(homeDir, resolved);
  if (relHome && !relHome.startsWith('..') && !path.isAbsolute(relHome)) {
    return `~/${relHome.replace(/\\/g, '/')}`;
  }
  return resolved.replace(/\\/g, '/');
}
