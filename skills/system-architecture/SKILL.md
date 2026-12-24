---
name: system-architecture
description: Use when designing software systems, evaluating monolith vs microservices, writing ADRs, applying DDD or Clean Architecture, modeling concurrency and fault tolerance, building codebase knowledge graphs, or generating architecture diagrams.
license: MIT
metadata:
  module: system-architecture
  tier: core
  version: "1.0.0"
  references: "references/architecture-patterns/distributed-and-clean-architecture.md"
---

# System Architecture

## Core Principle
Optimize for clear boundaries, low coupling, explicit data flow, and operational simplicity. Start with a well-structured **modular monolith** unless independent scaling, isolation, or team topology strictly justifies distributed services.

## Architectural Decision Process
1. **Map Context & Constraints:** Traffic profile, read/write ratio, consistency vs availability needs, data sensitivity, compliance, team size, and deployment platform.
2. **Establish Module Boundaries (DDD & Clean/Hexagonal Architecture):**
   - Separate **Domain Core** (pure business rules, invariants, types) from **Application Use Cases** and **Infrastructure Adapters** (HTTP, DB, queues, SDKs).
   - Enforce **SOLID** pragmatically: small cohesive interfaces, dependency inversion at volatile boundaries, composition over inheritance.
   - Avoid circular dependencies; enforce unidirectional dependency flow (`Adapters -> Application -> Domain`).
3. **Design for Resilience & Concurrency:**
   - Explicit timeouts, bounded retries with exponential backoff + jitter, circuit breakers, idempotency keys on mutating endpoints, and dead-letter queues for async jobs.
   - Choose concurrency primitives deliberately (transactions + optimistic/pessimistic locking, advisory locks, atomic compare-and-swap, queue workers).
4. **Record Architecture Decision Records (ADRs):** For any major structural choice, document: *Context -> Options Considered -> Decision -> Trade-offs & Consequences -> Reversibility*.

## Codebase Knowledge Graphs & Interactive Architecture Diagrams
- **Codebase Comprehension:** When onboarding onto an unfamiliar or large repository, build a lightweight dependency & data-flow map (entry points -> routers/controllers -> services -> data stores -> external APIs -> background jobs) before modifying core flows.
- **Architecture Visualization:** Produce crisp, accurate diagrams using Mermaid (`flowchart`, `sequenceDiagram`, `erDiagram`, `stateDiagram-v2`) or standalone self-contained HTML+SVG editorial architecture diagrams when visual exploration helps stakeholders understand boundaries, trust zones, and request paths.

## Deep Reference (Load On Demand)
For detailed distributed patterns, CQRS, saga/outbox patterns, caching topologies, and ADR templates, read `references/architecture-patterns/distributed-and-clean-architecture.md`.
