# Brain Senior Decision Checklists (Load On Demand)

Load ONLY the checklist section relevant to the decision in front of you.

---

## 1. Five-Lens Failure-Mode Stress Test
Before finalizing any architecture or feature, ask:
1. **10 Users (Day 1):** Is setup, local dev, error messaging, and deployment dead simple?
2. **10,000 Users (Growth):** Where are the N+1 queries, hot locks, memory leaks, missing indexes, unbounded payloads, or missing rate limits?
3. **Offline / Downstream Timeout:** What happens when the DB, Stripe, LLM provider, or network stalls for 30s or drops mid-request? (Timeouts, retries with jitter, idempotency keys, graceful UI fallback.)
4. **Wrong / Edge Input:** Empty strings, null/undefined, huge files, duplicate webhook deliveries, negative prices, Unicode/emoji, timezone/DST shifts, concurrent double-clicks.
5. **Determined Attacker:** Can a logged-in user access another tenant's ID (IDOR)? Inject SQL/shell/XSS/path-traversal? Trigger SSRF against `169.254.169.254`? Inject prompts into an AI tool call?

---

## 2. Trade-Off Matrix (Avoid Resume-Driven Engineering)

| Question | Junior Instinct | Principal Engineer Default |
| :--- | :--- | :--- |
| Monolith vs Microservices | "Split into 8 microservices for scale" | Modular monolith with clean internal boundaries until team/scale isolation demands splitting |
| Database Choice | "Add 3 databases + graph DB + cache on day 1" | PostgreSQL (or SQLite for embedded) first; add Redis/queues only when measured bottlenecks require them |
| Dependencies | "Install 12 npm packages for small helpers" | Standard library & existing project dependencies first; vet license, size, and CVEs before adding any package |
| AI Feature | "Ship prompt directly to production" | Live-checked model ID, Zod structured output, token/cost cap, prompt-injection boundary, and golden eval suite |
| UI Craft | "Use default AI template layout + generic copy" | Intentional visual direction, semantic CSS tokens, WCAG 2.2 AA contrast & keyboard focus, verified across 360px–1440px |

---

## 3. Token & Cost Pre-Flight Check (Money Rule)
Before launching a multi-file audit, large context read, or multi-agent fan-out:
- Can `grep` / symbol search / targeted line ranges replace reading entire files?
- Are only the 1–4 active domain `SKILL.md` files loaded?
- Are verbose test/build logs compressed to failures + counts before reasoning?
- For paid LLM/cloud APIs: is a per-request timeout, retry cap, and budget alert configured?

---

## 4. Persistent Project Memory Template (`.uacms/memory.md`)
Keep total file under 200 lines. Never store API keys, tokens, passwords, or customer PII.

```markdown
# Project Brain Memory

## Decisions
- [YYYY-MM-DD] Chose <option> over <alternative> because <trade-off / constraint>.

## Mistakes & Pitfalls Avoided
- [YYYY-MM-DD] <Symptom> caused by <root cause>. Guardrail: <test or invariant>.

## User Preferences
- Stack / formatting / verbosity / deployment preferences explicitly confirmed by user.
```

---

## 5. Final Principal-Engineer Sign-Off Gate
- [ ] Assumptions surfaced and requirements verified against real code/docs.
- [ ] Diff is minimal, surgical, readable, and contains zero `TODO`/placeholder stubs.
- [ ] Security boundaries verified (authz, validation, secrets, path/URL safety).
- [ ] Fresh tests, typechecks, and build executed *after the last edit* and observed passing.
- [ ] Durable lessons recorded in project memory if applicable.
