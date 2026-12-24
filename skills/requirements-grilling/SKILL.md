---
name: requirements-grilling
description: Use when exploring ambiguous product ideas, interviewing stakeholders before writing code, challenging hidden assumptions, modeling core domain entities and state machines, or converting vague requests into unambiguous testable contracts.
license: MIT
metadata:
  module: requirements-grilling
  tier: core
  version: "1.0.0"
  references: "skills/brain/references/decision-checklists.md"
---

# Requirements Grilling & Domain Modeling

Most costly software rewrites happen because teams jump into code before resolving 5 hidden ambiguities. **Interrogate assumptions ruthlessly, model core domain invariants and state transitions first, and freeze crisp acceptance criteria before scaffolding.**

---

## 1. Focused Grilling Protocol (High-Signal Questions Only)
Never dump 20 generic survey questions. First inspect the repo/context to answer everything discoverable on your own, then ask **3–5 sharp, decision-forcing questions** covering only genuine forks:
1. **Primary Actor & Core Job:** Who uses this on day 1, and what single end-to-end flow defines success?
2. **Boundaries & Non-Goals:** What is explicitly *out* of scope for v1 so we avoid building speculative complexity?
3. **Data & Ownership Rules:** Who owns each record, who can read/edit/delete it (tenant/role boundaries), and what must be immutable or audited?
4. **Failure & Edge Behavior:** What happens on duplicate submissions, partial external API failure, offline clients, or concurrent edits?
5. **Constraints:** Target scale, budget, compliance/privacy rules (PII, GDPR, payments), hosting environment, and deadline.

If sensible defaults exist and decisions are easily reversible, state your explicit assumptions in a short block and proceed rather than blocking unnecessarily.

---

## 2. Domain Modeling Before Tables or Endpoints
Define the domain in plain ubiquitous language before writing SQL or TypeScript:
- **Entities & Aggregates:** Name core nouns (`Order`, `Subscription`, `Invoice`, `Workspace`) and their ownership root.
- **Hard Invariants:** Rules that must NEVER be violated regardless of caller (e.g., *"an order total equals sum of line items minus validated discount; a refunded payment cannot transition back to pending"*).
- **Explicit State Machines:** Enumerate valid states, allowed transitions, triggering actor, and side effects (`draft → pending_payment → paid → fulfilled | refunded`), rejecting illegal transitions with `409 Conflict`.

---

## 3. Freezing Testable Acceptance Contracts
Convert every agreed requirement into falsifiable **Given / When / Then** scenarios covering:
- **Happy Path:** Expected persisted state, HTTP/UI response, and side effects.
- **Authorization & Abuse Path:** Unauthenticated (`401`), wrong tenant/role (`403`), and invalid input (`400`/`422`).
- **Concurrency & Idempotency Path:** Retried webhooks, double-clicks, or stale version writes.

Lock these scenarios into a concise spec or ADR before writing implementation code so engineering, QA, and review share one source of truth.
