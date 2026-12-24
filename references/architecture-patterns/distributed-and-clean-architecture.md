# Distributed Systems & Clean Architecture Reference

---

## 1. Architecture Style Selection Matrix

| Style | Choose When | Avoid When |
| :--- | :--- | :--- |
| **Modular Monolith** | Default choice for 90% of teams & greenfield systems — strong in-process module boundaries, single deployable, ACID transactions | Teams need independent language runtimes or isolated scaling/compliance planes |
| **Microservices** | Independent team ownership, sharply different scaling/hardware profiles (e.g., GPU inference vs CRUD API), strict fault/compliance isolation | Small team without mature observability, CI/CD, and distributed tracing |
| **Event-Driven / Queues** | Async workflows, spike absorption, fan-out notifications, audit trails, decoupled integrations | Simple synchronous request/response where caller needs immediate consistency |

## 2. Clean / Hexagonal Architecture & DDD Boundaries
- **Domain Layer:** Entities, Value Objects, Domain Errors, Pure Business Rules — **zero imports** from HTTP frameworks, ORMs, or cloud SDKs.
- **Application Layer:** Use Cases / Commands / Queries orchestrating transactions, authorization policies, and Port interfaces (`PaymentGateway`, `OrderRepository`, `Clock`).
- **Infrastructure Layer:** Concrete Adapters implementing Ports (Postgres repo, Stripe client, S3 uploader, HTTP controllers, CLI entry points).
- **Rule of Thumb:** Introduce ports/interfaces at *volatile I/O boundaries*, not for every trivial internal helper.

## 3. Distributed Resilience Patterns
1. **Transactional Outbox:** Write business state + outbox event inside the **same database transaction**, then relay outbox rows to Kafka/SQS/RabbitMQ — prevents dual-write inconsistency when brokers fail.
2. **Idempotency Keys:** Store `idempotency_key` + request hash + serialized response with a unique constraint so client/network retries return the original result safely without double-charging or duplicating records.
3. **Timeouts, Retries & Circuit Breakers:**
   - Every network hop needs a finite deadline strictly shorter than its caller's deadline.
   - Retry **only** transient failures (`429`, `502`, `503`, `504`, connection reset) on idempotent ops using **exponential backoff + full jitter** and a strict retry budget (e.g., max 3 attempts).
   - Trip a circuit breaker when downstream failure rate crosses threshold; degrade gracefully (cached read / queued write / clear `503`).
4. **Sagas & Compensation:** For multi-service workflows, prefer choreographed or orchestrated sagas with explicit compensating actions rather than fragile distributed 2PC locks.

## 4. Architecture Decision Record (ADR) Template
```markdown
# ADR-NNN: <Short Title>
- **Status:** Proposed | Accepted | Superseded by ADR-XXX
- **Date:** YYYY-MM-DD
- **Context:** What constraints, scale, or problem force a decision now?
- **Options Considered:**
  1. Option A — pros / cons
  2. Option B — pros / cons
- **Decision:** Chosen option and concrete reasoning.
- **Consequences:** Trade-offs accepted, operational impact, and reversibility plan.
```
