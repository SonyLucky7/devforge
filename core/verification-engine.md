# Verification Engine

## The Iron Law

**NO COMPLETION CLAIMS WITHOUT FRESH VERIFICATION EVIDENCE.**

If you did not run the verification command *after your latest edit* and observe its passing exit code and output, you may not claim it passes, works, or is fixed.

---

## Mandatory Verification Gates

| Change Type | Minimum Required Evidence |
| :--- | :--- |
| Logic / Feature / Bugfix | Relevant unit + integration tests run and passing (0 failures, 0 silent skips) |
| TypeScript / Compiled Code | Typecheck (`tsc --noEmit`) + production build passing with 0 errors |
| UI / Frontend | Production bundle build + responsive/a11y checks + browser/DOM verification where available |
| API / Backend / DB | Contract/schema validation tests + migration check + authz negative tests (401/403) |
| Security Fix | Failing exploit/regression test written first -> passes after fix + dependency/SAST scan |
| CLI / Installer | End-to-end execution in clean temp sandbox + idempotency re-run + clean uninstall verification |
| Release / Package | Full `verify` pipeline + package tarball inspection (`npm pack --dry-run`) |

---

## Anti-Rationalization Rules

- **"It's just a tiny change"** -> Tiny changes break builds and imports. Run verification.
- **"The tests passed earlier"** -> Earlier output is invalidated by every subsequent edit. Re-run.
- **"Tests are flaky so I skipped one"** -> Never silently skip failing tests; diagnose root cause or report the failure transparently.
- **"I wrote a stub for now"** -> Never deliver placeholder logic disguised as finished implementation.
- **"The linter had warnings I ignored"** -> Resolve warnings or document the exact justification.

---

## Verification Report Format

When concluding a task or stage, report concisely:
1. Exact verification commands executed.
2. Observed exit status and key counts (e.g., `64/64 tests passed`, `0 TypeScript errors`, `0 security findings`).
3. Any remaining known limitations, unsupported environments, or manual steps required.
