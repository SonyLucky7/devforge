import { z } from 'zod';

export const SupportLevelSchema = z.enum(['verified', 'experimental']);
export type SupportLevel = z.infer<typeof SupportLevelSchema>;

export const InstallScopeSchema = z.enum(['project', 'global', 'custom']);
export type InstallScope = z.infer<typeof InstallScopeSchema>;

export const AdapterTypeSchema = z.enum([
  'skill-directory',
  'skill-directory-plus-mdc',
  'skill-directory-plus-managed-block',
  'skill-directory-plus-rule-file',
]);
export type AdapterType = z.infer<typeof AdapterTypeSchema>;

export const AgentDetectionSchema = z.object({
  homeMarkers: z.array(z.string()),
  projectMarkers: z.array(z.string()),
  envVars: z.array(z.string()),
  commands: z.array(z.string()),
});

export const AgentDefinitionSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  vendor: z.string().min(1),
  supportLevel: SupportLevelSchema,
  skillFormat: z.string().min(1),
  adapterType: AdapterTypeSchema,
  projectSkillsDir: z.string().min(1),
  globalSkillsDir: z.string().nullable(),
  globalEnvOverride: z
    .object({
      envVar: z.string().min(1),
      suffix: z.string().min(1),
    })
    .optional(),
  legacyProjectDirs: z.array(z.string()).default([]),
  legacyGlobalDirs: z.array(z.string()).default([]),
  companionRuleFile: z.string().nullable().optional(),
  scopes: z.array(InstallScopeSchema),
  detection: AgentDetectionSchema,
  versionCompatibility: z.string().min(1),
  specialConfig: z.string().min(1),
  uninstallStrategy: z.string().min(1),
});
export type AgentDefinition = z.infer<typeof AgentDefinitionSchema>;

export const AgentRegistrySchema = z.object({
  schemaVersion: z.string(),
  updatedAt: z.string(),
  agents: z.array(AgentDefinitionSchema).min(1),
});
export type AgentRegistry = z.infer<typeof AgentRegistrySchema>;

export const SkillTierSchema = z.enum(['core', 'domain', 'optional-heavy']);
export type SkillTier = z.infer<typeof SkillTierSchema>;

export const SkillModuleSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  tier: SkillTierSchema,
  defaultEnabled: z.boolean(),
  summary: z.string().min(1),
  keywords: z.array(z.string().min(1)).min(1),
  references: z.array(z.string()).default([]),
  estimatedTokens: z.number().int().positive(),
  estimatedSizeKb: z.number().positive(),
  upstreamSources: z.array(z.string()).default([]),
});
export type SkillModule = z.infer<typeof SkillModuleSchema>;

export const SkillCatalogSchema = z.object({
  schemaVersion: z.string(),
  version: z.string(),
  modules: z.array(SkillModuleSchema).min(1),
});
export type SkillCatalog = z.infer<typeof SkillCatalogSchema>;

export const ManagedFileRecordSchema = z.object({
  relativePath: z.string(),
  absolutePath: z.string(),
  sha256: z.string(),
});
export type ManagedFileRecord = z.infer<typeof ManagedFileRecordSchema>;

export const ManagedBlockRecordSchema = z.object({
  filePath: z.string(),
  createdFile: z.boolean(),
  agentId: z.string(),
});
export type ManagedBlockRecord = z.infer<typeof ManagedBlockRecordSchema>;

export const InstallManifestSchema = z.object({
  schemaVersion: z.literal('1.0.0'),
  packageName: z.string(),
  version: z.string(),
  installedAt: z.string(),
  updatedAt: z.string(),
  scope: InstallScopeSchema,
  targetRoot: z.string(),
  skillInstallDirs: z.array(z.string()),
  agents: z.array(z.string()),
  modules: z.array(z.string()),
  companionRulesEnabled: z.boolean(),
  managedFiles: z.array(ManagedFileRecordSchema),
  managedBlocks: z.array(ManagedBlockRecordSchema),
  backupDir: z.string().nullable(),
});
export type InstallManifest = z.infer<typeof InstallManifestSchema>;

export interface DetectedAgent {
  agent: AgentDefinition;
  detected: boolean;
  signals: string[];
  resolvedProjectDir: string;
  resolvedGlobalDir: string | null;
}

export interface InstallOptions {
  cwd: string;
  homeDir?: string;
  scope: InstallScope;
  customDir?: string;
  agentIds: string[];
  moduleIds: string[];
  localOnly?: boolean;
  installCompanionRules?: boolean;
  dryRun?: boolean;
  packageRoot?: string;
}

export interface PlannedInstallTarget {
  agentIds: string[];
  skillDir: string;
  rootBoundary: string;
}

export interface PlannedCompanionWrite {
  agentId: string;
  filePath: string;
  mode: 'file' | 'managed-block';
  rootBoundary: string;
}

export interface InstallPlan {
  version: string;
  scope: InstallScope;
  selectedAgents: AgentDefinition[];
  skippedAgents: Array<{ agentId: string; reason: string }>;
  unsupportedConfigs: Array<{ agentId: string; reason: string }>;
  targets: PlannedInstallTarget[];
  companions: PlannedCompanionWrite[];
  enabledModules: SkillModule[];
  referencesToCopy: string[];
  estimatedFilesCount: number;
  estimatedDiskKb: number;
  estimatedDurationMs: number;
  estimatedDurationLabel: string;
  timeAdvisory: string;
  externalDownloads: string[];
  securityStatus: {
    passed: boolean;
    findingsCount: number;
    summary: string;
  };
  manifestPath: string;
}

export interface InstallResult {
  plan: InstallPlan;
  dryRun: boolean;
  succeededTargets: string[];
  succeededAgents: string[];
  skippedAgents: Array<{ agentId: string; reason: string }>;
  unsupportedConfigs: Array<{ agentId: string; reason: string }>;
  failedInstallations: Array<{ target: string; error: string }>;
  backupDir: string | null;
  manifestPath: string;
  filesWritten: number;
  elapsedMs: number;
  rolledBack: boolean;
}

export interface SecurityFinding {
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  file: string;
  line?: number;
  message: string;
}

export interface SecurityAuditReport {
  passed: boolean;
  scannedFiles: number;
  findings: SecurityFinding[];
  checkedAt: string;
}

export type TaskTier = 'T1' | 'T2' | 'T3' | 'T4' | 'T5';

export interface RoutingResult {
  prompt: string;
  tier: TaskTier;
  tierLabel: string;
  modules: SkillModule[];
  references: string[];
  estimatedSkillTokens: number;
  estimatedMonolithTokens: number;
  tokenSavingsPercent: number;
  multiAgentRecommended: boolean;
  recommendedRoles: string[];
  phasedPlan?: Array<{ phase: string; modules: string[] }>;
}
