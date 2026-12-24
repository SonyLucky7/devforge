import fs from 'node:fs';
import path from 'node:path';
import pc from 'picocolors';
import { getPackageRoot } from '../installer/platform.js';
import { auditSkillPackage, scanMarkdownSecurity } from '../installer/security.js';

export function runFullSecurityAudit(packageRoot?: string): {
  passed: boolean;
  scannedFiles: number;
  findings: Array<{ severity: string; file: string; line?: number; message: string }>;
} {
  const root = getPackageRoot(packageRoot);
  const baseReport = auditSkillPackage(root);
  const findings = [...baseReport.findings];
  let scannedFiles = baseReport.scannedFiles;

  // 1. Verify mandatory governance & legal audit files exist
  const requiredGovernance = [
    'LICENSE',
    'THIRD_PARTY_NOTICES.md',
    'ATTRIBUTION.md',
    'REPOSITORY_CATALOG.md',
    'LICENCE_AUDIT.md',
    'SECURITY_AUDIT.md',
  ];
  for (const doc of requiredGovernance) {
    const full = path.join(root, doc);
    if (!fs.existsSync(full)) {
      findings.push({
        severity: 'high',
        category: 'missing-governance-doc',
        file: doc,
        message: `Required audit/legal file "${doc}" is missing`,
      });
    } else {
      scannedFiles++;
      findings.push(...scanMarkdownSecurity(doc, fs.readFileSync(full, 'utf8')));
    }
  }

  // 2. Scan installer/ and agents/ TypeScript code for unsafe shell exec / eval / hardcoded secrets
  const codeDirs = ['installer', 'agents/adapters', 'scripts'];
  const unsafeCodeRules: Array<{ regex: RegExp; message: string }> = [
    { regex: /\bchild_process\b.*\bexec\s*\(/, message: 'Avoid shell-interpolated child_process.exec(); use execFile or native Node APIs' },
    { regex: /\beval\s*\(/, message: 'Prohibited dynamic eval() detected in installer code' },
    { regex: /\bnew\s+Function\s*\(/, message: 'Prohibited dynamic Function constructor detected in installer code' },
    { regex: /http:\/\/(?!localhost|127\.0\.0\.1|www\.apache\.org|opensource\.org)/i, message: 'Plaintext http:// URL detected in source code (HTTPS required)' },
  ];

  for (const dir of codeDirs) {
    const fullDir = path.join(root, dir);
    if (!fs.existsSync(fullDir)) continue;
    for (const file of fs.readdirSync(fullDir)) {
      if (!file.endsWith('.ts')) continue;
      if (file === 'security-audit.ts' || file === 'security.ts') continue; // skip rule definitions themselves
      const full = path.join(fullDir, file);
      const rel = path.relative(root, full).replace(/\\/g, '/');
      const text = fs.readFileSync(full, 'utf8');
      scannedFiles++;
      const lines = text.split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i] ?? '';
        for (const rule of unsafeCodeRules) {
          if (rule.regex.test(line)) {
            findings.push({
              severity: 'high',
              category: 'unsafe-code-pattern',
              file: rel,
              line: i + 1,
              message: rule.message,
            });
          }
        }
      }
    }
  }

  const hasBlocking = findings.some((f) => f.severity === 'critical' || f.severity === 'high');
  return {
    passed: !hasBlocking,
    scannedFiles,
    findings,
  };
}

if (import.meta.url === `file:///${process.argv[1]?.replace(/\\/g, '/')}` || process.argv[1]?.endsWith('security-audit.ts')) {
  const res = runFullSecurityAudit();
  if (res.passed) {
    console.log(pc.green(`✓ Security audit passed (${res.scannedFiles} files scanned, ${res.findings.length} findings)`));
  } else {
    console.error(pc.red(`✗ Security audit failed with ${res.findings.length} finding(s):`));
    for (const f of res.findings) {
      console.error(pc.red(`  [${f.severity.toUpperCase()}] ${f.file}:${f.line ?? 0} — ${f.message}`));
    }
    process.exit(1);
  }
}
