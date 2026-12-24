---
name: code-review
description: Use when reviewing pull requests, inspecting git diffs, auditing code quality and simplicity, checking edge cases and security regressions, giving structured code review feedback, or critically evaluating received review suggestions.
license: MIT
metadata:
  module: code-review
  tier: core
  version: "1.0.0"
  references: "references/github-repositories/distilled-patterns.md"
---

# Code Review & Simplification

## Core Principle
Review code for **correctness, security, simplicity, and maintainability** — not personal style preferences. Every review finding must point to a concrete defect, risk, or measurable simplification.

## Two-Stage Staff Review Protocol
### Stage 1: Specification & Boundary Compliance
- Does the diff actually satisfy all functional requirements and acceptance criteria?
- Are all scope boundaries respected (surgical changes only — no drive-by refactors or unintended file edits)?
- Are public APIs, database schemas, CLI flags, and file formats backward-compatible (or explicitly versioned)?

### Stage 2: Deep Engineering Quality Audit
Inspect the diff systematically across 6 lenses:
1. **Correctness & Edge Cases:** Null/undefined handling, empty arrays, off-by-one bounds, timezone/DST/UTF-8 issues, race conditions, partial failure cleanup, resource leaks.
2. **Security:** Server-side authz checks on every mutation/read, input validation, parameterized queries, path traversal/symlink safety, SSRF/XSS/CSRF, zero leaked secrets or unsafe shell execution.
3. **Simplicity (Least-Code Discipline):** Flag unnecessary abstractions, duplicate helpers, dead branches, speculative flags, and over-engineered wrappers — without removing validation, error handling, or tests.
4. **Performance:** N+1 queries, accidental O(n²) loops on unbounded inputs, unnecessary full-file reads, missing pagination, blocking sync calls on async servers, bundle bloat.
5. **Test Quality:** Do tests prove real behavior and failure paths, or merely assert mock wiring? Did tests actually run after the final edit?
6. **Observability & Maintainability:** Clear naming, structured error messages with context, zero `TODO` stubs in production paths.

## Actionable Feedback & Receiving Review
- **Classify findings by severity:**
  - **Blocker:** Bugs, security flaws, data loss, broken builds/tests — must fix before merge.
  - **Major:** Missing edge cases, architectural drift, serious maintainability or perf flaws.
  - **Minor / Nit:** Clarity improvements (clearly labeled optional).
- **When Receiving Review Feedback:** Verify technically before implementing — do not blindly apply questionable suggestions or offer performative agreement; check against codebase invariants and tests, push back with evidence if a suggestion breaks a requirement.
