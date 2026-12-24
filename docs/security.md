# Security Architecture

The UACMS installer and skill library are engineered as security-critical developer tooling.

---

## 1. Core Security Guarantees

1. **Zero Executable Third-Party Scripts:** Every skill inside `core/`, `skills/`, and `references/` is strictly inert Markdown or JSON. Both `installer/security.ts` and `scripts/security-audit.ts` fail closed if any `.sh`, `.ps1`, `.bat`, `.py`, `.exe`, or `hooks.json` file appears inside the skill payload.
2. **Zero Runtime External Provider Downloads:** Installing UACMS copies only audited local files from the installed package—never executing `curl | sh`, `git clone`, or uninspected upstream installers.
3. **Path Traversal & Symlink Escape Defense:** Every filesystem operation passes through `assertPathInsideRoot()` (canonical `path.resolve` + null-byte & `..` rejection) and `assertNoSymlinkEscape()` (`lstatSync` + `realpathSync` walk verifying no symlink redirects outside the authorized project/home/custom boundary).
4. **Atomic Writes & Automatic Rollback:** Files are written via sibling temp-file + atomic `renameSync`. Before overwriting any existing file, `BackupSession` snapshots it with SHA-256 verification; if any write fails mid-install, UACMS automatically rolls back.
5. **Prompt-Injection & Secret Scanner:** Automated static scanning inspects every Markdown skill and doc file for pipe-to-shell commands, hidden bidirectional/zero-width Unicode characters, prompt-override/exfiltration directives, and leaked credential formats (`ghp_`, `sk-`, `AKIA`, PEM private keys).
6. **HTTPS-Only Remote Checks with SSRF Protection:** Optional registry update checks (`uacms update --remote`) pass through `validateHttpsUrl()`, rejecting `http://`, `file://`, URL credentials, loopback/RFC 1918 private IPs, and cloud metadata endpoints (`169.254.169.254`).
7. **SHA-256 Artifact Checksums:** `checksums.json` records SHA-256 digests for all packaged skill, core, reference, registry, and template files. Verify integrity anytime via `npx universal-ai-coding audit`.
8. **Zero Telemetry & Zero Credential Access:** UACMS sends zero analytics pings and never reads, logs, or transmits `.env` files, API keys, or git credentials.

---

## 2. Running Security Verification Locally

```bash
# Built-in CLI audit (scans all inert files + verifies checksums.json)
npx universal-ai-coding audit

# Full repository security audit (inert payload + installer TS code + governance docs)
npm run audit:security

# Dependency advisory scan
npm audit

# Security unit tests (path traversal, symlink escape, SSRF, prompt injection, tamper checks)
npx vitest run tests/security/security-controls.test.ts
```

For the full 52-repository upstream script/hook surface assessment, see [`SECURITY_AUDIT.md`](../SECURITY_AUDIT.md).
