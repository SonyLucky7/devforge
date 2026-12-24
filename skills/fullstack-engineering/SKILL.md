---
name: fullstack-engineering
description: Use when building end-to-end web applications combining frontend, backend, authentication, authorization, sessions, realtime systems, caching, background jobs, file uploads, and production readiness.
license: MIT
metadata:
  module: fullstack-engineering
  tier: domain
  version: "1.0.0"
  references: "references/technology-guides/web-frameworks.md, references/technology-guides/backend-runtimes.md"
---

# Full-Stack Engineering

## Core Principle
Own the entire vertical slice from database constraint to browser pixel: share types and validation contracts across the boundary, keep secrets strictly server-side, and design for network latency, retries, and partial failures.

## End-to-End Integration Architecture
1. **Shared Contracts & Type Safety:**
   - Share schema definitions or generate client types directly from OpenAPI / GraphQL / tRPC / server-action contracts so frontend and backend never silently drift.
   - Enforce validation at **both** edges: client validation for immediate UX feedback, server validation as the authoritative security boundary.
2. **Authentication, Sessions & RBAC:**
   - Use established auth protocols/providers or battle-tested session stores; avoid rolling bespoke crypto.
   - Implement CSRF protection on cookie-authenticated mutations, rotate session IDs on privilege changes, and verify permissions server-side on every loader, server action, and API route.
3. **Realtime & Background Processing:**
   - Choose the simplest push transport: Server-Sent Events (SSE) for unidirectional streaming (notifications, LLM streams); WebSockets for bidirectional collaboration/presence.
   - Handle reconnection with exponential backoff, heartbeats, and state resync cursors.
   - Move slow I/O (exports, email, media transcoding, webhook delivery) to background queues with idempotent retry handlers and visible job-status polling/SSE.
4. **File Uploads & Media Safety:**
   - Upload large binaries directly to object storage (S3/R2/GCS) via short-lived presigned URLs with strict content-type, size limits, and server-side MIME/magic-byte verification.
   - Serve untrusted user uploads from an isolated asset domain/bucket with `Content-Disposition` and `X-Content-Type-Options: nosniff`.
5. **Multi-Layer Caching Strategy:**
   - Browser/CDN cache headers (`Cache-Control`, `ETag`) -> Application/Redis cache with explicit TTL + invalidation keys -> Database query/index optimization.
   - Prevent cache stampedes and never cache user-private responses in shared CDN layers (`Vary` + `Cache-Control: private, no-store` for sensitive data).

## Production Readiness Gate
- End-to-end smoke test covering auth -> core CRUD -> error handling -> logout.
- Strict separation of public (`NEXT_PUBLIC_*`/`VITE_*`) vs server-only env vars.
- Structured error tracking, rate limiting, and verified migration rollback plan.
