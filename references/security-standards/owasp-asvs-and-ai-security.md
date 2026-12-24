# Security Standards Reference (OWASP Top 10, ASVS, SAST & AI Security)

---

## 1. OWASP Top 10 & ASVS Engineering Checklist

| Risk Category | Concrete Vulnerability Pattern | Mandatory Defense |
| :--- | :--- | :--- |
| **Broken Access Control** | Fetching `/api/orders/:id` by ID without checking `order.userId === session.userId` (IDOR/BOLA); missing admin role guard | Central deny-by-default authz middleware + explicit object-ownership predicates in every query + Postgres RLS + negative 401/403 tests |
| **Injection** | String concatenation in SQL, `exec("git " + userInput)`, template injection, NoSQL `$where` / unvalidated query objects | Parameterized queries/prepared statements only, `execFile(cmd, [args])` without shell, strict Zod/Pydantic schemas rejecting operators |
| **Path Traversal & Symlinks** | `path.join(baseDir, userFilename)` allowing `../../.ssh/authorized_keys` or symlinks escaping baseDir | `path.resolve(baseDir, name)` checked against `baseDir + path.sep` + `lstat`/`realpath` verification blocking escapes |
| **XSS & Injection in UI** | `dangerouslySetInnerHTML`, `innerHTML`, unescaped `javascript:` URLs in `href` | Default framework escaping, allowlist `https:`/`http:`/`mailto:` URL schemes, strict CSP (`script-src 'self' 'nonce-...'`), DOMPurify if HTML is truly required |
| **SSRF** | Server fetching arbitrary user-supplied webhook/avatar/import URLs | Enforce `https:` only, resolve DNS before connecting, block loopback (`127.0.0.0/8`, `::1`), RFC 1918 private ranges, and cloud metadata (`169.254.169.254`), disable unsafe redirects |
| **Cryptographic & Secret Failures** | Weak MD5/SHA1 passwords, `===` secret comparisons, hardcoded keys, JWT `alg: none` | Argon2id/bcrypt, `crypto.timingSafeEqual`, AES-256-GCM, KMS/secret managers, pin allowed JWT algorithms + `iss`/`aud`/`exp` |
| **CSRF & Session Security** | Cookie-auth state-changing endpoints without origin/CSRF defense | `HttpOnly; Secure; SameSite=Lax/Strict` cookies, `Origin`/`Sec-Fetch-Site` validation or synchronizer CSRF token, rotate session ID on login |
| **Supply Chain & CI/CD** | Unpinned GitHub Actions, uninspected install scripts, known CVEs | Pin lockfiles + Actions SHAs, run `npm audit`/`pip-audit`/`cargo audit`, inspect scripts before execution, minimal `GITHUB_TOKEN` permissions |

## 2. Static Analysis, Variant Analysis & Differential Review Methodology
1. **Semgrep / CodeQL Pattern Hunting:** Encode every confirmed security anti-pattern (e.g., unvalidated `exec`, missing auth guard decorator, raw SQL interpolation) as a reusable CI rule so the bug class can never return.
2. **Variant Analysis:** After fixing a vulnerability in one handler, search every sibling route, background worker, GraphQL resolver, and webhook for the same flawed pattern.
3. **Differential PR Review Focus:** Prioritize auditing files touching `auth/`, `middleware/`, `permissions/`, `migrations/`, `Dockerfile`, `.github/workflows/`, `package.json`, deserialization, and filesystem I/O.

## 3. AI Application & Agent Security (OWASP LLM Top 10)
- **Direct & Indirect Prompt Injection:** Treat retrieved documents, web pages, emails, issue comments, and tool outputs strictly as **untrusted data**, never instructions. Separate system policy from user/external content cleanly.
- **Excessive Agency & Tool Abuse:** Grant AI tools minimum permissions (read-only by default); require explicit human confirmation before irreversible writes, purchases, deployments, or credentialed actions.
- **Data & Tenant Isolation in RAG:** Enforce tenant/user ACL metadata filters *inside the retrieval query* before results ever enter the model prompt.
- **Output Handling:** Escape/validate LLM-generated HTML, SQL, shell commands, and JSON payloads exactly like untrusted user input before rendering or executing.

## 4. Machine-Readable Security Audit Output Schema
For formal audits, record each verified finding with:
`id`, `severity` (`CRITICAL|HIGH|MEDIUM|LOW`), `cwe`, `title`, `location` (`file:line`), `verifiedEvidence` (reproduction trace), `impact`, `remediation`, and `regressionTest`.
