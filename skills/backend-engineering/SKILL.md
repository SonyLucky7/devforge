---
name: backend-engineering
description: Use when building APIs, services, workers, or server applications in Node.js, NestJS, Express, Fastify, Python, FastAPI, Django, Flask, Go, Java, Spring Boot, PHP, Laravel, Ruby on Rails, .NET, or Rust.
license: MIT
metadata:
  module: backend-engineering
  tier: domain
  version: "1.0.0"
  references: "references/technology-guides/backend-runtimes.md"
---

# Backend Engineering

## Core Principle
Treat every external request as untrusted, isolate domain logic from transport frameworks, enforce explicit error envelopes and timeouts, and ensure every endpoint is observable, authorized, and idempotent where appropriate.

## Production Service Architecture
1. **Clean Layered Structure:**
   - **Transport Layer (Controllers/Routes/Handlers):** Parse & validate request schema, extract authenticated principal, call service, serialize response. Never bury SQL or domain invariants here.
   - **Service / Domain Layer:** Business rules, authorization policy checks (object-level RBAC/ABAC), transaction boundaries, idempotency.
   - **Data & Integration Layer (Repositories/Clients):** Parameterized queries, connection pooling, external HTTP clients with timeouts & retries.
2. **Validation & Uniform Error Handling:**
   - Validate headers, params, query strings, and bodies at the edge with strict schemas (Zod, Pydantic, Bean Validation, Serde/Validator) and reject unknown fields on sensitive mutations.
   - Return one consistent error envelope across the entire service (e.g., RFC 9457 Problem Details: `type`, `title`, `status`, `detail`, `requestId`, `errors[]`) — never leak raw stack traces or SQL errors to clients.
3. **Authentication, Authorization & Sessions:**
   - Verify authentication centrally, but enforce **object-level authorization (BOLA/IDOR defense)** on every resource query/mutation.
   - Hash passwords with Argon2id or bcrypt; sign short-lived tokens with rotation and secure `HttpOnly; Secure; SameSite` cookies for browser sessions.
4. **Reliability & Operations:**
   - Graceful shutdown (`SIGTERM`/`SIGINT` draining in-flight requests and closing DB/queue pools).
   - Structured JSON logging with correlation/request IDs and strict secret/PII redaction.
   - Health endpoints: `/healthz` (liveness) vs `/readyz` (dependency readiness).
   - Offload slow/retryable work (emails, webhooks, video/AI jobs, billing sync) to durable queues/workers with idempotent job keys.

## Deep Reference (Load On Demand)
For language/framework specifics (Node/NestJS/Express/Fastify, Python/FastAPI/Django/Flask, Go, Java/Spring Boot, PHP/Laravel, Rails, .NET, Rust Axum/Actix, Cloudflare Workers), read `references/technology-guides/backend-runtimes.md`.
