---
name: skill-authoring
description: Use when creating, auditing, refactoring, or benchmarking AgentSkills v1 SKILL.md modules, designing progressive-disclosure reference splits, writing positive and negative skill-triggering evals, or validating token budgets and security boundaries for coding agent skills.
license: MIT
metadata:
  module: skill-authoring
  tier: core
  version: "1.0.0"
  references: "skills/skill-authoring/references/skill-evals-and-spec.md"
---

# Skill Authoring & Triggering Evals

Skills are executable behavioral contracts for AI coding agents, not essays. **Write tight, verifiable, trigger-accurate `SKILL.md` modules backed by progressive-disclosure references and automated eval suites.**

---

## 1. AgentSkills v1 Structural Contract
- **Folder Layout:** `skills/<kebab-case-id>/SKILL.md` with optional on-demand `references/*.md` (zero uninspected executable scripts inside portable skill packs).
- **YAML Frontmatter (L0 Metadata — Always Loaded):**
  - `name`: Exact kebab-case match to the folder name (`^[a-z0-9-]+$`).
  - `description`: Start with `"Use when..."`, state concrete user-task triggers, and stay under 300 characters so L0 catalogs stay tiny.
  - `license`: Valid SPDX identifier (`MIT`, `Apache-2.0`, etc.).
  - `metadata`: `module`, `tier` (`core` | `domain` | `optional-heavy`), `version`, and `references`.
- **Token Budgets (Prevent Context Rot):**
  - Root router `SKILL.md`: `<= 2,200` tokens (`~7,700` chars).
  - Individual domain `SKILL.md`: `<= 1,500–1,800` tokens (`~5,200–6,300` chars).
  - Deep lookup tables, matrices, checklists, and code templates belong in `references/` loaded **only on demand**.

---

## 2. Writing High-Signal Instructions (Zero Fluff)
- **Rules Over Essays:** Replace vague advice (*"write good tests"*) with falsifiable pass/fail gates (*"write a failing regression test first; verify exit code 0 after the final edit"*).
- **Ban Redundant Boilerplate:** Never repeat universal principles already enforced in `core/engineering-principles.md` inside every subskill.
- **Concrete Anti-Patterns:** Explicitly name the top 3–5 failure modes agents actually commit in that domain so the model avoids them immediately.
- **Cross-Agent Portability:** Never depend on vendor-only slash commands, local Python hooks, or undocumented host paths inside core Markdown instructions.

---

## 3. Triggering & Compliance Evaluation Suite (Mandatory)
A skill is unproven until tested against three eval buckets:
1. **Positive Trigger Evals (Recall):** 5–10 realistic user prompts that MUST route to this skill (including messy phrasing, typos, and indirect symptoms).
2. **Negative Trigger Evals (Precision):** 5–10 adjacent prompts that MUST NOT false-trigger this skill (preventing context bloat).
3. **Behavioral Compliance Evals:** Compare unguided output vs skill-assisted output on concrete tasks — measure defect rate, security compliance, token overhead, and verification evidence.

---

## 4. Security & Licence Hygiene Before Merging
- Scan every file for hidden HTML comments, base64 payloads, curl-pipe-sh snippets, credential-exfiltration prompts, or external URLs presented as commands.
- Never copy unlicensed or incompatible-license upstream skills verbatim — synthesize original, properly attributed engineering guidance and update `LICENCE_AUDIT.md`, `THIRD_PARTY_NOTICES.md`, and SHA-256 `checksums.json`.

## On-Demand Reference
Load `skills/skill-authoring/references/skill-evals-and-spec.md` for trigger-eval templates, frontmatter schemas, and token-budget regression tests.
