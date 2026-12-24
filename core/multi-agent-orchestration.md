# Multi-Agent Engineering Orchestration

Enable parallel specialist delegation when running on multi-agent capable runtimes (Claude Code, Google Antigravity, Codex, OpenCode, Cursor background agents) while guaranteeing a **first-class single-agent fallback** everywhere.

---

## When to Delegate vs Stay Single-Agent

| Condition | Mode |
| :--- | :--- |
| T1 Trivial or T2 Focused task | **Single Agent** (delegation overhead exceeds benefit) |
| Tightly coupled edits in the same 1–2 files | **Single Agent** (prevents merge conflicts) |
| T3/T4 task with 2+ independent workstreams (e.g., frontend + backend + tests, or multi-angle audit) | **Multi-Agent Parallel Specialists** (if runtime supports subagents) |
| Runtime lacks subagent APIs | **Phased Single-Agent Fallback** — execute one specialist checklist per phase in clean sequence |

---

## Specialist Role Catalog

| Role | Owned Responsibility | Required Modules | Mandatory Deliverable |
| :--- | :--- | :--- | :--- |
| **Principal Architect** | System boundaries, ADRs, schemas, API contracts, dependency graph | `system-architecture`, `planning-and-requirements` | Approved spec + interfaces + file ownership map |
| **UI/UX Designer** | Visual direction, design tokens, responsive layout, motion, a11y spec | `ui-ux-engineering`, `accessibility` | Token table + component state spec |
| **Frontend Engineer** | Pages, components, client state, SSR/SSG, performance, a11y markup | `frontend-engineering`, `accessibility` | Working UI + component tests + clean build |
| **Backend Engineer** | Services, endpoints, authn/authz, queues, error handling, contracts | `backend-engineering`, `api-integrations` | Working API + contract/authz tests |
| **Database Engineer** | Relational/NoSQL schemas, indexes, RLS, migrations, query tuning | `database-engineering` | Tested schema + reversible migrations + EXPLAIN proof |
| **AI Engineer** | LLM integration, RAG, embeddings, MCP tools, evals, cost/safety controls | `ai-engineering`, `context-engineering` | Typed AI integration + automated eval suite |
| **Security Engineer** | Threat model, OWASP/ASVS audit, SAST/variant review, secrets & supply chain | `security-engineering` | Prioritized findings + verified fixes/regression tests |
| **QA Engineer** | Test plan, unit/integration/E2E/Playwright/load/a11y verification | `testing-and-qa` | Passing test suite + coverage/edge-case report |
| **DevOps Engineer** | Docker, K8s, Terraform, CI/CD, observability, zero-downtime deploy | `devops-and-cloud`, `deployment-and-scaling` | Validated IaC/CI configs + deployment runbook |
| **Code Reviewer** | Independent diff review for spec compliance, simplicity, edge cases, security | `code-review`, `security-engineering` | Severity-ranked review (`Blocker` / `Major` / `Minor`) |

---

## Delegation Contract (Handoff Schema)

Every delegated specialist receives a self-contained brief (never a raw multi-thousand-line transcript):
1. **Objective:** Single crisp outcome statement.
2. **Owned Files / Boundaries:** Exact directories/files this specialist may write; read-only boundaries elsewhere.
3. **Contracts & Invariants:** Exact TypeScript types, OpenAPI schema, DB columns, or design tokens shared across boundaries.
4. **Active Modules:** Only the 1–2 UACMS `skills/<module>/SKILL.md` files needed.
5. **Verification Command:** Exact command the specialist must pass before reporting completion.

---

## Conflict Resolution & Integration Gate

1. **Disjoint File Ownership:** Never assign two parallel writers to the same file.
2. **Contract First:** Freeze shared interfaces (`types.ts`, OpenAPI spec, DB schema) before fanning out frontend and backend workers.
3. **Central Integration Verification:** After all specialists return, the lead agent merges changes, resolves any contract drift, and runs the **full end-to-end verification suite** (`typecheck + build + all tests + security audit`) before declaring completion.
