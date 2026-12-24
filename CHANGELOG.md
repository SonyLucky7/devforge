# Changelog

All notable changes to Universal AI Coding Master Skill (UACMS) will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-24

### Added
- **Master Skill & Core Engines:** Progressive-disclosure root `SKILL.md` plus 8 core engine documents (`master-router`, `task-classifier`, `context-manager`, `skill-loader`, `workflow-engine`, `verification-engine`, `engineering-principles`, `multi-agent-orchestration`).
- **23 Modular Engineering Skills:** Complete self-contained pure-Markdown skill library covering product, planning, architecture, frontend, backend, full-stack, UI/UX, mobile, desktop, games, APIs, databases, AI/RAG/MCP, security, testing/QA, debugging/performance, DevOps/cloud, deployment/scaling, context engineering, documentation, code review, accessibility (WCAG 2.2 AA), and maintenance/modernization.
- **13 Deep On-Demand Reference Guides:** Technology guides across web frameworks, backend runtimes, mobile platforms, desktop platforms, 12 game engines, databases/ORMs, distributed/clean architecture, QA/testing matrices, OWASP/ASVS & AI security, LLM internals & context budgeting, cloud/DevOps scaling, distilled ecosystem patterns, and a 52-repo capability index.
- **52-Repository Live Audit & Legal Governance:** `REPOSITORY_CATALOG.md`, `LICENCE_AUDIT.md`, `THIRD_PARTY_NOTICES.md`, `ATTRIBUTION.md`, `SECURITY_AUDIT.md`, and `references/github-repositories/catalog.json`.
- **Interactive CLI Installer (`universal-ai-coding` / `uacms`):**
  - Automatic detection of installed AI coding agents across 14 environments (12 verified, 2 experimental).
  - Interactive multi-agent selection + interactive per-skill selection & curated presets right in the terminal.
  - Project, global, custom directory, and local-only installation scopes.
  - Idempotent atomic file writes, timestamped backups, manifest-driven uninstall preserving user files, local-edit-safe updater with rollback, and `--dry-run` preview.
- **Security Controls & Automated Verification:**
  - Path traversal & symlink escape prevention, HTTPS-only SSRF guard, prompt-injection & secret scanner, executable-script payload prohibition, SHA-256 `checksums.json`, and 0 npm dependency vulnerabilities.
  - 9 Vitest suites (36 tests including all 15 Section 12 automated evaluation scenarios) + 14-agent sandbox compatibility test runner + GitHub Actions CI & release workflows.
