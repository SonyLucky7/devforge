---
name: git-workflow
description: Use when managing git branches, git worktrees, atomic commits, rebases, merge conflicts, pull request preparation, finishing development branches, or rigorously evaluating and acting on incoming code review feedback.
license: MIT
metadata:
  module: git-workflow
  tier: core
  version: "1.0.0"
  references: "references/github-repositories/distilled-patterns.md"
---

# Git Lifecycle, Worktrees & Code Review Reception

Clean git history and safe branch isolation keep parallel engineering fast and reversible. **Isolate risky work, commit atomic verified slices, verify review suggestions before applying them, and never force-push or destroy unbacked user work.**

---

## 1. Branch & Worktree Isolation
- **When to Use `git worktree`:** Use an isolated worktree (`git worktree add ../repo-feat -b feat/topic`) when implementing multi-file features, running parallel subagent edits, or testing risky refactors without disturbing the active working tree.
- **Safety Verification:** Before creating a worktree inside a project directory, verify the worktree path is gitignored so nested worktrees never get committed accidentally.
- **Clean Baseline Check:** Run `git status --short` and baseline tests inside the new worktree before writing implementation code; clean up merged worktrees with `git worktree remove` and `git worktree prune`.

---

## 2. Atomic Commits & Non-Destructive History
- **One Logical Change Per Commit:** Separate formatting/mechanical renames from behavioral logic changes so `git bisect` and `git revert` stay surgical.
- **Conventional Messages:** `<type>(<scope>): <imperative summary>` (`feat`, `fix`, `refactor`, `test`, `docs`, `chore`) explaining *why*, never just listing filenames.
- **Destructive Action Guard:** Never run `git reset --hard`, `git checkout -- .`, `git clean -fd`, or `git push --force` on shared branches without explicit user confirmation and a verified backup/reflog safety check.
- **Secret Pre-Commit Gate:** Inspect `git diff --cached` before committing to ensure zero `.env` files, private keys, API tokens, or temporary debug dumps enter history.

---

## 3. Receiving Code Review Feedback (Technical Rigor Over Performative Agreement)
- **Verify Before Implementing:** Never blindly apply review comments with *"Great catch!"* when a suggestion is ambiguous, breaks existing invariants, or introduces unnecessary complexity.
- **6-Step Response Loop:** Read full feedback → restate technical requirement → verify against actual codebase & tests → evaluate trade-offs → push back politely with concrete evidence if a suggestion harms correctness/YAGNI, OR implement cleanly with regression tests.
- **Clarify First:** If 2+ comments conflict or lack clear acceptance criteria, resolve all ambiguities before modifying code.

---

## 4. Finishing a Development Branch
Before merging, opening a PR, or tagging a release:
1. Run the full verification suite (`typecheck`, `build`, `lint`, `test`) and inspect fresh exit codes (`0`).
2. Review the complete `git diff main...HEAD` line by line for accidental artifacts, dead code, or security regressions.
3. Rebase or merge cleanly onto the target branch, re-run verification after conflict resolution, and write a concise PR summary covering **What changed**, **Why**, **Verification commands run**, and **Rollback plan**.
