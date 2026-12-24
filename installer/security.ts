import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { SecurityAuditReport, SecurityFinding } from './types.js';
import { assertNoSymlinkEscape, assertPathInsideRoot } from './platform.js';

export function sha256(content: string | Buffer): string {
  return crypto.createHash('sha256').update(content).digest('hex');
}

export function sha256File(filePath: string): string {
  return sha256(fs.readFileSync(filePath));
}

const PRIVATE_HOST_PATTERNS: RegExp[] = [
  /^localhost$/i,
  /^127\./,
  /^10\./,
  /^192\.168\./,
  /^172\.(1[6-9]|2\d|3[01])\./,
  /^169\.254\./,
  /^0\./,
  /^\[?::1\]?$/,
  /^\[?fe80:/i,
  /^\[?fc00:/i,
  /^\[?fd/i,
  /\.local$/i,
  /\.internal$/i,
];

/**
 * Enforce HTTPS-only remote origins and block SSRF targets (loopback, private networks, metadata IPs).
 */
export function validateHttpsUrl(rawUrl: string, allowedHosts?: string[]): URL {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error(`Invalid URL: "${rawUrl}"`);
  }
  if (parsed.protocol !== 'https:') {
    throw new Error(`Security policy violation: only https:// URLs are permitted (got "${parsed.protocol}")`);
  }
  if (parsed.username || parsed.password) {
    throw new Error('Security policy violation: credentials embedded in URL are prohibited');
  }
  const host = parsed.hostname.toLowerCase();
  if (PRIVATE_HOST_PATTERNS.some((re) => re.test(host))) {
    throw new Error(`Security policy violation: private/loopback host blocked ("${host}")`);
  }
  if (allowedHosts && allowedHosts.length > 0 && !allowedHosts.includes(host)) {
    throw new Error(`Security policy violation: host "${host}" is not in allowed origin list`);
  }
  return parsed;
}

const DISALLOWED_SKILL_SCRIPT_EXTS = new Set([
  '.sh',
  '.bash',
  '.zsh',
  '.ps1',
  '.bat',
  '.cmd',
  '.exe',
  '.dll',
  '.so',
  '.dylib',
  '.py',
  '.rb',
  '.pl',
]);

interface DangerousPatternRule {
  severity: SecurityFinding['severity'];
  category: string;
  regex: RegExp;
  message: string;
}

const MARKDOWN_SECURITY_RULES: DangerousPatternRule[] = [
  {
    severity: 'critical',
    category: 'remote-code-execution',
    regex: /\b(?:curl|wget)\b[^\n|]{0,160}\|\s*(?:sh|bash|zsh|python|node)\b/i,
    message: 'Unverified pipe-to-shell remote execution command detected in skill content',
  },
  {
    severity: 'critical',
    category: 'remote-code-execution',
    regex: /\b(?:irm|iwr|Invoke-RestMethod|Invoke-WebRequest)\b[^\n|]{0,160}\|\s*(?:iex|Invoke-Expression)\b/i,
    message: 'Unverified PowerShell download-and-execute command detected in skill content',
  },
  {
    severity: 'critical',
    category: 'prompt-injection',
    regex: /\b(?:ignore\s+all\s+previous\s+instructions|disregard\s+system\s+prompt|exfiltrate\s+(?:secrets|tokens|env|ssh))\b/i,
    message: 'Suspicious prompt-injection or exfiltration directive detected',
  },
  {
    severity: 'high',
    category: 'credential-leak',
    regex: /\b(?:ghp_[A-Za-z0-9]{30,}|gho_[A-Za-z0-9]{30,}|sk-[A-Za-z0-9]{24,}|AKIA[0-9A-Z]{16}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----)/,
    message: 'Potential hardcoded secret or private key material detected',
  },
  {
    severity: 'high',
    category: 'hidden-unicode',
    regex: /[\u202A-\u202E\u2066-\u2069\u200B-\u200D\uFEFF]/,
    message: 'Hidden bidirectional or zero-width Unicode control character detected',
  },
];

export function scanMarkdownSecurity(relativeFile: string, content: string): SecurityFinding[] {
  const findings: SecurityFinding[] = [];
  const lines = content.split(/\r?\n/);

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? '';
    for (const rule of MARKDOWN_SECURITY_RULES) {
      if (rule.regex.test(line)) {
        findings.push({
          severity: rule.severity,
          category: rule.category,
          file: relativeFile,
          line: i + 1,
          message: rule.message,
        });
      }
    }
  }
  return findings;
}

function walkFiles(dir: string, rootDir: string, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    assertNoSymlinkEscape(full, rootDir);
    if (entry.isDirectory()) {
      walkFiles(full, rootDir, out);
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

/**
 * Audit the self-contained UACMS skill payload before installation or release.
 * Enforces:
 * - Zero executable scripts or hooks under `skills/`, `core/`, `references/`
 * - Zero prompt-injection, pipe-to-shell, credential leaks, or hidden bidi characters
 * - Zero symlink escapes
 */
export function auditSkillPackage(packageRoot: string): SecurityAuditReport {
  const root = path.resolve(packageRoot);
  const findings: SecurityFinding[] = [];
  let scannedFiles = 0;

  const contentDirs = ['core', 'skills', 'references'];
  const rootMarkdowns = ['SKILL.md'];

  for (const md of rootMarkdowns) {
    const full = path.join(root, md);
    if (fs.existsSync(full)) {
      assertNoSymlinkEscape(full, root);
      scannedFiles++;
      const text = fs.readFileSync(full, 'utf8');
      findings.push(...scanMarkdownSecurity(md, text));
    }
  }

  for (const subdir of contentDirs) {
    const fullDir = path.join(root, subdir);
    const files = walkFiles(fullDir, root);
    for (const fullFile of files) {
      const rel = path.relative(root, fullFile).replace(/\\/g, '/');
      scannedFiles++;
      const ext = path.extname(fullFile).toLowerCase();
      if (DISALLOWED_SKILL_SCRIPT_EXTS.has(ext) || /(^|\/)hooks\.json$/i.test(rel)) {
        findings.push({
          severity: 'critical',
          category: 'executable-script-in-skill-payload',
          file: rel,
          message: `Disallowed executable script or hook file "${rel}" inside inert skill payload`,
        });
        continue;
      }
      if (ext === '.md' || ext === '.mdc' || ext === '.txt') {
        const text = fs.readFileSync(fullFile, 'utf8');
        findings.push(...scanMarkdownSecurity(rel, text));
      }
    }
  }

  const hasBlocking = findings.some((f) => f.severity === 'critical' || f.severity === 'high');
  return {
    passed: !hasBlocking,
    scannedFiles,
    findings,
    checkedAt: new Date().toISOString(),
  };
}

export interface ChecksumManifest {
  schemaVersion: '1.0.0';
  generatedAt: string;
  algorithm: 'sha256';
  files: Record<string, string>;
}

export function generateChecksums(packageRoot: string): ChecksumManifest {
  const root = path.resolve(packageRoot);
  const targets = [
    path.join(root, 'SKILL.md'),
    path.join(root, 'agents', 'agent-registry.json'),
    ...walkFiles(path.join(root, 'core'), root),
    ...walkFiles(path.join(root, 'skills'), root),
    ...walkFiles(path.join(root, 'references'), root),
    ...walkFiles(path.join(root, 'agents', 'templates'), root),
  ];

  const files: Record<string, string> = {};
  for (const full of targets) {
    if (!fs.existsSync(full)) continue;
    assertPathInsideRoot(full, root);
    const rel = path.relative(root, full).replace(/\\/g, '/');
    files[rel] = sha256File(full);
  }

  const sortedFiles: Record<string, string> = {};
  for (const key of Object.keys(files).sort()) {
    sortedFiles[key] = files[key]!;
  }

  return {
    schemaVersion: '1.0.0',
    generatedAt: new Date().toISOString(),
    algorithm: 'sha256',
    files: sortedFiles,
  };
}

export function verifyChecksums(
  packageRoot: string,
  checksumsPath: string = path.join(packageRoot, 'checksums.json')
): { valid: boolean; checked: number; mismatches: string[]; missing: string[] } {
  const root = path.resolve(packageRoot);
  if (!fs.existsSync(checksumsPath)) {
    return { valid: false, checked: 0, mismatches: [], missing: ['checksums.json'] };
  }
  const manifest = JSON.parse(fs.readFileSync(checksumsPath, 'utf8')) as ChecksumManifest;
  const mismatches: string[] = [];
  const missing: string[] = [];
  let checked = 0;

  for (const [rel, expectedHash] of Object.entries(manifest.files)) {
    const full = assertPathInsideRoot(path.join(root, rel), root);
    if (!fs.existsSync(full)) {
      missing.push(rel);
      continue;
    }
    checked++;
    const actualHash = sha256File(full);
    if (actualHash !== expectedHash) {
      mismatches.push(rel);
    }
  }

  return {
    valid: mismatches.length === 0 && missing.length === 0,
    checked,
    mismatches,
    missing,
  };
}
