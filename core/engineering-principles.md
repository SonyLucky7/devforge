# Core Engineering Principles

Synthesized from battle-tested software craft methodologies (least-code-that-works discipline, surgical editing rigor, spec-driven clarity, and defensive engineering).

---

## 1. Think & Surface Assumptions Before Coding
- Never silently guess ambiguous business rules, data contracts, or destructive operations.
- State assumptions explicitly before writing non-trivial code; if multiple valid interpretations exist, present trade-offs concisely or choose the safest reversible default and document it.
- Read existing code and architecture before proposing abstractions — understand *why* something exists before deleting or rewriting it.

## 2. Simplicity First (Least Code That Works)
- Write the minimum clean, readable code that fully satisfies requirements.
- Reject speculative abstractions, premature plugin systems, single-use wrappers, and redundant configuration layers.
- **Never trade away correctness, input validation, error handling, security controls, or tests** in the name of brevity. Simplicity removes unnecessary complexity, never safety.

## 3. Surgical Changes Only
- Touch only the files and lines directly required for the task.
- Do not drive-by reformat unrelated code, rename working symbols, or refactor untouched modules unless explicitly requested.
- Clean up every orphan import, dead helper, or temporary artifact created by your own edits.

## 4. Goal-Driven Verifiable Execution
- Convert vague requests into concrete, verifiable success criteria before coding:
  - *"Fix the bug"* -> Reproduce with a failing test, fix root cause, verify test passes.
  - *"Make it faster"* -> Measure baseline latency/queries/bundle size, optimize bottleneck, re-measure and report delta.
  - *"Harden the API"* -> Enumerate threat vectors, add automated negative security tests, confirm all pass.

## 5. Security & Reliability By Default
- Validate untrusted data at every boundary (HTTP, CLI args, filesystem paths, env vars, tool outputs, LLM outputs).
- Fail closed on authentication, authorization, path containment, and cryptographic checks.
- Prefer atomic file writes, idempotent operations, explicit timeouts, and bounded retries with jitter.
- Zero hardcoded secrets; zero uninspected third-party script execution.

## 6. Respect the Ecosystem & Licensing
- Inspect licenses before incorporating external code or documentation.
- Prefer standard library and platform primitives before adding new npm/PyPI/Cargo dependencies.
- Verify real versions, APIs, and deprecations rather than relying on stale assumptions.
