# Distilled Ecosystem Patterns (Self-Contained UACMS Synthesis)

This reference consolidates the highest-leverage, battle-tested techniques synthesized across all **52 audited open-source skill repositories** into portable, text-first engineering guidance with zero external runtime dependencies.

---

## 1. Coding Behaviour & Craft Discipline
- **Four Surgical Rules (Engineering Discipline):**
  1. *Think before coding:* Surface hidden assumptions, ambiguities, and simpler alternatives before editing.
  2. *Simplicity first:* Write the minimum clear code that works; reject speculative abstractions and unused configurability — while **never** cutting input validation, error handling, security controls, or tests.
  3. *Surgical changes:* Touch only lines directly needed for the task; leave unrelated code untouched; clean up every orphan import/helper created by your edits.
  4. *Goal-driven verifiable execution:* Convert goals into executable tests/checks before declaring done.
- **Two-Stage Plan & Review Loop:** Spec -> Plan -> TDD (RED/GREEN/REFACTOR) -> Spec-compliance review -> Code-quality review -> Fresh verification command evidence.
- **Role-Based Engineering Reviews:** Switch intentionally between Product Reviewer (scope & user value), Architect Reviewer (boundaries & failure modes), Security Auditor (trust boundaries & OWASP), and QA Engineer (edge cases & browser verification).

## 2. Token Efficiency, Compression & Session Memory
- **Progressive Disclosure (`L0 -> L1 -> L2 -> L3`):** Never preload all documentation; inject only the active domain skill and only the matching section of deep guides.
- **Tool-Output Compression (Headroom Discipline):** Before retaining large command output, logs, or search results in reasoning, collapse repetitive noise and keep only failing assertions, exact file:line pointers, counts, and unique error signatures.
- **Ultra-Concise Output Mode (Caveman Option):** When requested or under tight token budgets, switch replies to dense technical bullets (zero pleasantries/filler) while maintaining 100% code and verification accuracy.
- **Cross-Session Checkpointing (Persistent Memory Pattern):** Record compact structured checkpoints (*Objective, Decisions, Touched Files, Test Evidence, Next Step*) so long coding sessions and post-compaction resumes lose zero architectural context.

## 3. UI/UX Craft, Art Direction, Slides & Editorial Diagrams
- **Anti-AI-Slop Visual Audit:**
  - Reject generic purple/blue default SaaS hero gradients, uniform 3-card feature grids, uncalibrated font pairings, and cliché marketing headlines.
  - Define an explicit **visual direction** (palette tokens, expressive display + legible body typography, spacing rhythm, surface elevation, motion curve) before writing component styles.
  - Own composable, accessible component primitives (Radix/Base UI/shadcn/ui style) styled through CSS custom properties.
  - Always verify desktop (`1440px`), tablet (`768px`), and mobile (`360px`) layouts plus light/dark contrast and keyboard focus states.
- **Editorial Technical Diagrams:** Build clear, scannable Mermaid or self-contained HTML+SVG diagrams matched to intent (system topology, trust boundaries, request sequence, data model, state machine) with restrained palettes and readable labels.
- **Interactive HTML Presentations & Programmable Motion:** Keep HTML slide decks self-contained (keyboard navigation, print/PDF styles, crisp hierarchy, one visual claim per slide) and use deterministic frame timing (`requestAnimationFrame` / timeline math) for HTML/CSS/JS motion compositions.

## 4. Codebase Comprehension & Architecture Mapping
- **Knowledge-Graph Mental Model:** For large or legacy codebases, map *Entry Points -> Routers/Commands -> Domain Services -> Persistence/State -> External Integrations -> Tests* before modifying shared abstractions.
- **Blast-Radius Estimation:** Before editing any shared type, schema, or utility, locate every caller/reference across source and tests so changes remain atomic and regression-free.

## 5. Natural Human Writing & Product Growth Copy
- **Humanized Technical Writing:** Strip robotic transitions ("In today's fast-paced world", "Moreover", "Delve into", "Seamlessly leverage") and replace vague adjectives with concrete numbers, commands, constraints, and real examples.
- **Product Positioning & Conversion Clarity:** Lead with the user's concrete problem and measurable outcome; make setup steps copy-pasteable and verifiable in under 2 minutes.

## 6. Security & Authorized Inspection Rigor
- **Multi-Phase Verified Audits:** Enumerate attack surface -> inspect authn/authz & data boundaries -> verify each suspected vulnerability with a concrete trace/reproducer -> run variant analysis for sibling bugs -> report machine-actionable severity, impact, and patch.
- **Authorized Reverse Engineering Boundary:** Static/runtime artifact analysis (bundles, mobile packages, desktop binaries, network captures) is strictly restricted to applications the developer owns or has explicit written authorization to inspect.
