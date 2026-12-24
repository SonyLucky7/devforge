import fs from 'node:fs';
import path from 'node:path';
import type { AgentRegistry, DetectedAgent } from './types.js';
import { loadAgentRegistry } from './compatibility.js';
import {
  getHomeDir,
  isCommandOnPath,
  resolveAgentSkillsBaseDir,
} from './platform.js';

export interface DetectAgentsOptions {
  cwd?: string;
  homeDir?: string;
  env?: NodeJS.ProcessEnv;
  registry?: AgentRegistry;
  checkPathCommands?: boolean;
}

/**
 * Automatically detect installed or active AI coding agents across:
 * 1. Home directory markers (~/.claude, ~/.gemini/antigravity, ~/.cursor, etc.)
 * 2. Workspace project markers (.cursor, .claude, .agents, .github/copilot-instructions.md, etc.)
 * 3. Active runtime environment variables (CLAUDE_CONFIG_DIR, CURSOR_AGENT, CODEX_HOME, etc.)
 * 4. Installed CLI binaries on PATH (claude, agy, codex, gemini, cursor, opencode, windsurf, etc.)
 */
export function detectInstalledAgents(options: DetectAgentsOptions = {}): DetectedAgent[] {
  const cwd = path.resolve(options.cwd || process.cwd());
  const homeDir = getHomeDir(options.homeDir);
  const env = options.env ?? process.env;
  const registry = options.registry ?? loadAgentRegistry();
  const checkCommands = options.checkPathCommands ?? true;

  return registry.agents.map((agent) => {
    const signals: string[] = [];

    for (const marker of agent.detection.homeMarkers) {
      const full = path.join(homeDir, marker);
      if (fs.existsSync(full)) {
        signals.push(`home:~/${marker}`);
      }
    }

    for (const marker of agent.detection.projectMarkers) {
      const full = path.join(cwd, marker);
      if (fs.existsSync(full)) {
        signals.push(`project:${marker}`);
      }
    }

    for (const envVar of agent.detection.envVars) {
      if (env[envVar]?.trim()) {
        signals.push(`env:${envVar}`);
      }
    }

    if (checkCommands) {
      for (const cmd of agent.detection.commands) {
        if (isCommandOnPath(cmd, env)) {
          signals.push(`cli:${cmd}`);
        }
      }
    }

    const resolvedProjectDir =
      resolveAgentSkillsBaseDir(agent, 'project', { cwd, homeDir, env }) ??
      path.join(cwd, agent.projectSkillsDir);
    const resolvedGlobalDir = resolveAgentSkillsBaseDir(agent, 'global', { cwd, homeDir, env });

    return {
      agent,
      detected: signals.length > 0,
      signals,
      resolvedProjectDir,
      resolvedGlobalDir,
    };
  });
}
