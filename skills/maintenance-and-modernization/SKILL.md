---
name: maintenance-and-modernization
description: Use when refactoring legacy codebases, executing strangler-fig migrations, upgrading dependencies or frameworks, paying down technical debt, deprecating APIs safely, or comprehending large unfamiliar repositories.
license: MIT
metadata:
  module: maintenance-and-modernization
  tier: domain
  version: "1.0.0"
  references: "references/architecture-patterns/distributed-and-clean-architecture.md"
---

# Maintenance & Modernization Engineering

## Core Principle
Modernize **incrementally behind safety nets**. Big-bang rewrites almost always fail; characterization tests + narrow seams + strangler-fig migration deliver zero-downtime modernization with verifiable parity.

## Legacy Comprehension Workflow
Before modifying unfamiliar or high-debt code:
1. **Map the System Graph:** Trace entry points (routes, CLI commands, cron jobs, event consumers), data stores, external APIs, and tightly coupled hotspots (highest churn × complexity files).
2. **Identify Load-Bearing Invariants:** Understand *why* weird edge-case code exists (`git log -S`, `git blame`, issue links) before removing it.
3. **Establish a Characterization Test Harness:** Capture current observable inputs/outputs as automated tests *before* touching production logic so every refactor step proves behavioral equivalence.

## Safe Refactoring & Strangler-Fig Migrations
1. **Small Reversible Steps:** Separate structural refactors (renaming, extracting modules, inverting dependencies) from behavioral changes (bug fixes, new features) into distinct commits/PRs.
2. **Strangler-Fig Pattern:**
   - Introduce a facade/router seam in front of the legacy component.
   - Route one vertical slice or percentage of traffic to the modern implementation (shadow-read/compare outputs where possible).
   - Retire legacy code paths only after telemetry confirms zero traffic and parity.
3. **Dependency & Runtime Upgrades:**
   - Upgrade one major ecosystem axis at a time (e.g., Node runtime -> TypeScript -> framework -> test runner), read official migration guides/breaking changes, run full tests + security audit after each hop.
   - Audit lockfile diffs and prune abandoned or duplicated transitive packages.
4. **Deprecation & Tech Debt Discipline:**
   - Document deprecation timelines, emit non-fatal warnings/metrics to track remaining callers, and delete dead code aggressively once unused (version control preserves history).
   - Prioritize tech debt that actively slows delivery, causes incidents, or creates security exposure — ignore cosmetic debt in cold, stable code.
