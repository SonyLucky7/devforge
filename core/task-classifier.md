# Task Classifier

Classify every incoming engineering request before loading skills or modifying files. The tier controls module count, planning rigor, and delegation strategy.

---

## Complexity Tiers

| Tier | Label | Characteristics | Max Concurrent Modules | Required Workflow Phases | Delegation |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **T1** | **Trivial** | Typo fix, config tweak, one-line bug fix, simple lookup | 0–1 | Understand -> Build -> Verify | Single agent |
| **T2** | **Focused** | Single-domain feature, unit test suite, isolated bug, query optimization, doc page | 1–2 | Understand -> Plan -> Build -> Verify -> Review | Single agent |
| **T3** | **Multi-Domain** | Feature spanning UI + API + DB, CI/CD + Docker setup, RAG + MCP integration, security hardening | 2–4 | Understand -> Research -> Plan -> Design -> Build -> Verify -> Review | Single agent or 2–3 specialists |
| **T4** | **Full Lifecycle** | Greenfield app (SaaS, e-commerce, mobile app, 3D game), major rewrite, platform migration | 2–3 per phase (phased) | All 8 phases (Understand -> Ship) | Multi-agent specialist delegation (fallback: phased single-agent) |
| **T5** | **Incident / Security** | Production outage, active CVE, auth bypass, data corruption, severe latency regression | 3–5 | Triage -> Reproduce -> Mitigate -> Root-Cause Fix -> Variant Scan -> Verify | Lead investigator + optional security/QA reviewer |

---

## Classification Signals

### Project Context Signals
- **Greenfield:** Empty or scaffold-only workspace -> verify requirements, choose minimal proven stack, establish tests & CI early.
- **Existing Codebase:** Inspect repository conventions (`package.json`, linters, tests, CI, architecture docs) first; match existing style instead of imposing foreign patterns.
- **Legacy / High-Debt Codebase:** Add characterization tests before refactoring; prefer incremental strangler-fig changes over risky big-bang rewrites.

### Upgrade Rule
If hidden complexity surfaces mid-task (e.g., a "simple form change" requires database migration, RBAC changes, and webhook updates), **upgrade the tier immediately**, pause to update the plan, and load the additional required module. Never silently downgrade rigor on security or verification.
