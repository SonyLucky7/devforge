---
name: documentation-engineering
description: Use when writing READMEs, technical architecture docs, API/OpenAPI specs, database documentation, developer onboarding guides, deployment runbooks, changelogs, release notes, ADRs, editorial HTML+SVG diagrams, interactive HTML slides, or natural human-sounding client/user guides.
license: MIT
metadata:
  module: documentation-engineering
  tier: domain
  version: "1.0.0"
  references: "references/github-repositories/distilled-patterns.md"
---

# Documentation Engineering

## Core Principle
Good documentation lets a new engineer understand, run, verify, and safely modify a system in minutes — without reading every source file. Write directly, verify every command you document, and eliminate robotic AI filler.

## Documentation Artifacts & Standards
1. **README.md (5-Minute Entry Point):** What it solves (1 sentence), Quickstart (verified copy-paste commands), Architecture overview, Key commands/configuration, Security/License, Links to deep docs.
2. **Architecture & ADRs:** System diagram (Mermaid or editorial HTML+SVG), module boundaries, data flow, trust boundaries, and immutable ADRs recording *why* key choices were made.
3. **API & Database Documentation:** Generate OpenAPI 3.1 specs directly from schemas/routes so docs never drift; document auth flows, error envelopes, rate limits, entity relationships, and migration policies.
4. **Operations & Onboarding:** Local setup prerequisites, `.env.example` with every variable explained, deployment runbook, rollback procedure, troubleshooting FAQ (symptom -> root cause -> exact fix).
5. **Changelogs & Release Notes:** Follow Keep a Changelog + Semantic Versioning (`Added`, `Changed`, `Deprecated`, `Removed`, `Fixed`, `Security`), highlighting breaking changes and upgrade steps upfront.

## Visual Diagrams & Presentations
- **Editorial Diagrams:** Choose the diagram type that matches the question (architecture flowchart, sequence diagram, ER diagram, state machine, or self-contained HTML+SVG publication diagram) — keep labels concise, readable, and visually balanced.
- **Interactive HTML Slides:** When building technical decks, use clean self-contained HTML/CSS with keyboard navigation, crisp typographic hierarchy, and one clear insight per slide.

## Natural Human Writing Discipline (Anti-AI-Slop Prose)
Eliminate telltale AI writing patterns from docs, READMEs, and user guides:
- Strip hollow intensifiers and clichés ("delve", "tapestry", "revolutionize", "seamless", "game-changer", "robust and scalable" without concrete numbers).
- Prefer concrete verbs, real command examples, exact file paths, and specific constraints over vague adjectives.
- Write concise code comments explaining **WHY** a non-obvious invariant or workaround exists — never narrate *what* self-evident code does.
- Verify every CLI command, flag, and link against the actual repository before publishing.
