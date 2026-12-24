---
name: api-integrations
description: Use when designing or integrating REST, GraphQL, WebSockets, gRPC, OpenAPI, API versioning, OAuth 2.0, OpenID Connect, JWT, rate limiting, webhooks, Stripe/payment APIs, or resilient third-party SDK integrations.
license: MIT
metadata:
  module: api-integrations
  tier: domain
  version: "1.0.0"
  references: "references/technology-guides/backend-runtimes.md"
---

# API & Third-Party Integrations

## Core Principle
Design APIs **contract-first** with strict schemas, backward-compatible evolution, uniform error formats, idempotent writes, and defensive isolation around every third-party dependency.

## API Design Standards
1. **Protocol Selection:**
   - **REST + OpenAPI 3.1:** Default for public, web, mobile, and partner APIs; resource-oriented URLs, exact HTTP semantics (`200/201/204/400/401/403/404/409/422/429/503`), cursor-based pagination for mutable lists.
   - **GraphQL:** Rich multi-entity client views; enforce persisted queries/depth+complexity limits and DataLoader batching to eliminate N+1 queries.
   - **gRPC / Protobuf:** High-throughput typed internal service-to-service RPC and bidirectional streaming.
   - **WebSockets / SSE:** Realtime bidirectional state or server-pushed event streams.
2. **Versioning & Non-Breaking Evolution:**
   - Prefer additive non-breaking changes (new optional fields); when breaking changes are unavoidable, version cleanly (`/v1/`, `/v2/` or dated API version headers) with explicit deprecation headers (`Deprecation`, `Sunset`).
3. **Authentication, Rate Limiting & Abuse Controls:**
   - **OAuth 2.0 / OIDC:** Use Authorization Code + PKCE for user-facing apps; Client Credentials for machine-to-machine; strictly validate `iss`, `aud`, `exp`, `alg` (reject `alg: none`), and JWKS key rotation on JWTs.
   - Enforce per-identity and per-IP rate limits returning `429 Too Many Requests` with `Retry-After` and standard `RateLimit-*` headers.

## Webhooks, Payments & Third-Party Resilience
1. **Inbound Webhooks (e.g., Stripe, GitHub, Twilio):**
   - Verify HMAC/ed25519 cryptographic signatures against the **raw request body** with constant-time comparison and timestamp tolerance (replay protection).
   - Process asynchronously or idempotently by storing processed `event_id` keys — providers *will* deliver duplicates and out-of-order events.
2. **Payment Integrations (Stripe & Billing Best Practices):**
   - Never touch raw PAN/CVV card numbers directly (use hosted Checkout / Elements / PaymentIntents to minimize PCI scope).
   - Always compute prices, taxes, and discounts server-side; reconcile order fulfillment via verified webhooks, never solely via client redirect callbacks.
   - Pass deterministic `Idempotency-Key` headers on every charge/refund/payout call.
3. **Outbound HTTP Client Discipline:**
   - Wrap third-party SDKs behind a thin internal adapter interface; configure connect + read timeouts, bounded retries (only on safe/idempotent ops for `429`/`5xx`), circuit breaking, and strict response schema validation.
