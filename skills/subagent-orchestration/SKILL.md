---
name: subagent-orchestration
description: Use when decomposing complex tasks across parallel subagents, assigning specialist engineering roles, isolating concurrent file edits via git worktrees, structuring compact agent handoff briefs, or reconciling multi-agent outputs safely.
license: MIT
metadata:
  module: subagent-orchestration
  tier: core
  version: "1.0.0"
  references: "core/multi-agent-orchestration.md"
---

# Subagent Orchestration & Clean Handoffs

Multi-agent execution multiplies speed only when boundaries, file ownership, and verification contracts are crystal clear. **Keep simple work single-agent; delegate only genuinely independent or specialist-bounded tasks with strict isolation.**

---

## 1. Delegation Decision Gate
- **Stay Single-Agent (T1–T2):** Single-file fixes, tightly coupled sequential edits, or small lookups where handoff overhead exceeds execution time.
- **Dispatch Parallel Subagents (T3–T5):**
  - Independent codebase/docs research across 2+ subsystems.
  - Non-overlapping vertical slices (e.g., frontend UI, backend API, QA test suite) with an agreed shared interface contract.
  - Independent adversarial review (Security Auditor, Code Reviewer, Full-Site Visual Bug-Hunter QA) checking the developing agent's output with fresh eyes.

---

## 2. Strict Subagent Brief Contract
Subagents start fresh without your unspoken assumptions. Every brief MUST specify 5 fields:
1. **Exact Goal & Scope:** What problem to solve and explicit non-goals.
2. **Owned Files / Workspace Isolation:** Exact files/directories this worker may edit (use branched/shared workspace or `git worktree` whenever 2+ workers write files concurrently; read-only reviewers share the current workspace).
3. **Frozen Contracts & Constraints:** Shared types, OpenAPI schemas, design tokens, security rules, and style constraints.
4. **Verification Command(s):** Exact test/lint/build command the subagent must run before reporting done.
5. **Expected Return Format:** Concise summary of files changed, exact command outputs, and open blockers (never dump raw multi-thousand-line logs back to the coordinator).

---

## 3. Closed Specialist Loops (Build → Review → Fix)
- **Dev + QA Bug-Hunter Loop:** Developing agent builds → Browser/Visual QA agent crawls every tab & viewport and returns numbered defect tickets → Developing agent fixes every ticket → QA re-verifies until `0` defects remain.
- **Dev + Security/Code Reviewer Loop:** Never treat a subagent's self-reported "all good" as final proof — inspect the actual diff and run integrated tests on the merged tree.

---

## 4. Integration, Conflict Resolution & Universal Fallback
- Merge worker branches one at a time, resolving contract conflicts at the coordinator level, then run the **full project test + build suite** on the integrated tree.
- When running inside a coding agent without native subagent spawning, execute the exact same specialist phases sequentially in one thread, checkpointing compact state between phases (`core/context-manager.md`).
