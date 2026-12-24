---
name: planning-and-requirements
description: Use when translating user requests into technical specifications, PRDs, RFCs, acceptance criteria, implementation plans, milestone breakdowns, or risk registers before writing code.
license: MIT
metadata:
  module: planning-and-requirements
  tier: core
  version: "1.0.0"
---

# Planning & Requirements (Spec-Driven Development)

## Core Principle
Ambiguity caught during planning costs minutes; ambiguity caught after implementation costs days. Define explicit requirements, contracts, and verifiable acceptance criteria before scaffolding non-trivial code.

## Spec-Driven Lifecycle
1. **Inspect First:** Read existing codebase manifests, architecture, conventions, and git history before proposing changes.
2. **Surface Assumptions Explicitly:** List every assumption about auth, data retention, scale, browser/OS targets, and integrations. Ask concise clarifying questions *only* for decisions that cannot be safely reversed.
3. **Write a Focused Specification:**
   - **Goal & Non-Goals:** Exact boundaries of this deliverable.
   - **Functional Requirements:** Numbered, testable behaviors (`Given / When / Then` or explicit I/O contracts).
   - **Non-Functional Requirements:** Latency targets, concurrency, security/authz rules, accessibility (WCAG 2.2 AA), offline/error behavior.
   - **Data & Interface Contracts:** Entity models, API request/response schemas, error formats, CLI flags, or UI state transitions.
   - **Risk & Dependency Register:** External services, migration hazards, fallback behavior if a capability is unavailable.
4. **Milestone Slicing:** Break work into small, independent, vertical slices where every slice has:
   - Exact files to create or edit.
   - Concrete automated tests proving the slice works.
   - Zero broken intermediate states on the main branch.

## Plan Quality Checklist
- [ ] Every requirement maps to a concrete verification step (unit, integration, E2E, or build check).
- [ ] Edge cases are enumerated: empty inputs, invalid schemas, duplicate retries, network timeouts, unauthorized access, and partial failures.
- [ ] No placeholders ("TBD", "handle errors appropriately") remain in contracts or schemas.
- [ ] Complexity matches the problem — reject speculative frameworks or abstractions not demanded by requirements.

## Common Mistakes
- **Jumping straight into code on greenfield/multi-domain builds:** Always lock contracts and data models first.
- **Over-planning trivial fixes:** Follow `core/task-classifier.md` — T1 tasks need a 2-line mental plan, not a 5-page RFC.
