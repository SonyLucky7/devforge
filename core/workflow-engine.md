# 8-Phase Engineering Workflow Engine

Scale ceremony to the task tier (`core/task-classifier.md`), but **never skip verification or security**.

---

## Phase 1: Understand
- Read the user's request thoroughly and restate constraints internally.
- Inspect the existing repository structure, dependency manifests, scripts, tests, and conventions before touching code.
- Distinguish stated symptoms from the underlying problem.
- Surface assumptions explicitly; ask focused clarifying questions only when ambiguity would cause rework or irreversible choices.

## Phase 2: Research
- Verify installed framework/runtime versions in manifests (`package.json`, lockfiles, `pyproject.toml`, `go.mod`, `Cargo.toml`).
- Check current official documentation before writing code against volatile APIs (AI models/pricing, cloud bindings, payment SDKs, store policies).
- Audit third-party libraries for maintenance health, license compatibility, and security advisories before adding dependencies.

## Phase 3: Plan
- Write clear, testable requirements and acceptance criteria (spec-driven development).
- Select the simplest architecture that satisfies scale, security, and maintainability constraints.
- Define data models, API contracts, error envelopes, auth boundaries, and UI component boundaries up front.
- Slice work into small, independently verifiable milestones with concrete tests per slice.

## Phase 4: Design
- Establish intentional visual direction, typography, spacing, and color tokens (no generic defaults).
- Map component states: default, hover, focus-visible, loading, empty, error, disabled, and responsive breakpoints.
- Bake WCAG 2.2 AA accessibility (semantic landmarks, keyboard traversal, contrast, reduced motion) into the design before writing markup.

## Phase 5: Build
- Implement surgical, cohesive modules following existing project conventions.
- Write tests alongside or ahead of production code (TDD for logic, bugs, and security fixes).
- Validate all external inputs at system boundaries with explicit schemas.
- Handle failures deterministically with structured errors and safe fallbacks; zero placeholder implementations (`TODO`, fake hardcoded responses) in shipped paths.

## Phase 6: Verify
- Execute real verification commands: unit tests, integration/E2E tests, static type checks, linters, production build, and security checks.
- Verify critical user journeys, responsive layout, accessibility, and performance budgets.
- Inspect raw command exit codes and output (see `core/verification-engine.md`).

## Phase 7: Review
- Review the full `git diff` critically as a staff reviewer:
  - Correctness & edge cases (nulls, empty states, concurrency, timezones, retries)
  - Security (authz, injection, SSRF, secrets, dependencies)
  - Simplicity (remove dead code, speculative abstractions, over-engineering)
  - Maintainability & readability
- Fix every genuine defect found and re-run verification.

## Phase 8: Ship
- Validate environment variable templates (never commit real secrets), database migrations (with rollback plans), build artifacts, and release notes/changelog.
- Confirm monitoring, structured logging, health checks, and rollback procedures.
- Provide clear invocation, deployment, and verification instructions.
