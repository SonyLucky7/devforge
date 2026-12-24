# Backend Runtimes & Server Frameworks Reference

Load ONLY the runtime/framework section matching the target codebase.

---

## 1. Node.js & TypeScript (NestJS, Fastify, Express, Hono)
- **Fastify / Hono:** Schema-first validation (Zod/TypeBox/JSON Schema) with fast serialization and edge/Node portability.
- **NestJS:** Organize by domain modules (`orders/`, `billing/`, `auth/`); keep controllers thin, enforce `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })`, global exception filters returning consistent error envelopes, and DI-friendly repository ports.
- **Express:** Always use `helmet`, strict CORS allowlists, request size limits (`express.json({ limit: '100kb' })`), async error wrapper (Express 5 handles rejected promises natively), and centralized error middleware.
- **Node Production Hygiene:** Never block the event loop with sync crypto/compression/fs on hot request paths; enforce `AbortSignal.timeout()` on outbound `fetch`; drain HTTP server & DB pools cleanly on `SIGTERM`.

## 2. Cloudflare Workers & Edge Runtimes
- Keep cold starts tiny, avoid Node-only fs dependencies unless `nodejs_compat` is required, use platform bindings (`D1`, `R2`, `KV`, `Queues`, `Durable Objects`) with strict Zod input validation and typed `Env` interfaces.
- Use **Durable Objects** for single-writer strongly consistent state, WebSocket rooms, rate limiters, and coordination workflows.

## 3. Python (FastAPI, Django, Flask)
- **FastAPI:** Pydantic v2 request/response models (separate Create/Update/Response schemas so internal fields never leak), dependency injection for auth & DB sessions, async drivers (`asyncpg`, `httpx.AsyncClient`), avoid blocking sync I/O inside `async def` routes (use `def` or threadpool offload).
- **Django / DRF:** Leverage built-in ORM parameterization, CSRF protection, migration graph, `select_related`/`prefetch_related` to eliminate N+1 queries, explicit serializer field allowlists (never `fields = '__all__'`), and `DEBUG = False` with `SECURE_*` settings in production.
- **Flask:** Application factory pattern, blueprints per domain, explicit validation (Pydantic/Marshmallow), WSGI/ASGI server (Gunicorn/Uvicorn) — never ship Flask's dev server.

## 4. Go (net/http, Chi, Gin, Fiber, Echo)
- Propagate `context.Context` everywhere (HTTP -> service -> DB -> outbound HTTP) for cancellation and deadlines.
- Configure explicit `http.Server` timeouts (`ReadHeaderTimeout`, `ReadTimeout`, `WriteTimeout`, `IdleTimeout`) and graceful `Shutdown(ctx)`.
- Wrap errors with `%w`, check with `errors.Is`/`errors.As`, use `slog` structured logging, and avoid leaking goroutines (bound concurrency with `errgroup` / worker pools).

## 5. Java (Spring Boot)
- Constructor injection exclusively, immutable DTO records (`record CreateOrderRequest(...)`), Jakarta Bean Validation (`@Valid`), `@ControllerAdvice` returning RFC 9457 `ProblemDetail`, Spring Security with explicit deny-by-default rules, Flyway/Liquibase migrations, and HikariCP pool sizing.
- Beware JPA lazy-loading N+1 traps — use explicit `@EntityGraph` or JPQL fetch joins.

## 6. Rust (Axum, Actix-Web)
- Leverage typed extractors (`State`, `Json`, `Path`, `Extension`), `tower`/`tower-http` middleware (tracing, compression, timeouts, CORS, concurrency limits), `sqlx` compile-time checked queries, `thiserror`/`anyhow` mapped to safe HTTP errors, and never call `.unwrap()` on untrusted request data.

## 7. PHP (Laravel), Ruby on Rails & .NET (ASP.NET Core)
- **Laravel:** Form Requests for validation + authorization, Policies for object-level access, Eloquent eager loading (`with()`), Horizon/Queues for async jobs, strict `$fillable` mass-assignment protection.
- **Rails:** Strong Parameters, Pundit/CanCanCan authorization policies, ActiveRecord `includes` for N+1 prevention, Sidekiq/Solid Queue idempotent jobs, RuboCop/Brakeman security scans.
- **ASP.NET Core:** Minimal APIs or Controllers with FluentValidation/DataAnnotations, `ProblemDetails`, Policy-based Authorization, EF Core `AsNoTracking()` for read queries, `CancellationToken` propagation, and `IHttpClientFactory`.
