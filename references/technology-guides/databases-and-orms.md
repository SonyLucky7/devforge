# Databases, Caching & ORM Engineering Reference

Load ONLY the section matching your data store or ORM.

---

## 1. PostgreSQL, Supabase & Neon
- **Schema Design:** Prefer `BIGINT GENERATED ALWAYS AS IDENTITY` or `UUID` (v7 for index locality), `TEXT` over arbitrary `VARCHAR(n)` + `CHECK (length(col) <= n)`, `TIMESTAMPTZ` (UTC), `NUMERIC(12,2)` (or integer minor units like cents) for currency.
- **Indexing & Tuning:**
  - Always inspect slow queries with `EXPLAIN (ANALYZE, BUFFERS)`.
  - Composite B-tree order: equality predicates (`=`) first -> sort/range predicates (`>`, `<`, `ORDER BY`) second.
  - Create production indexes with `CREATE INDEX CONCURRENTLY` to avoid blocking writes.
  - Use GIN indexes for `JSONB` containment (`@>`) and full-text search (`tsvector`), partial indexes (`WHERE status = 'pending'`) for hot queues, and `pgvector` HNSW indexes for embeddings.
- **Supabase & Row-Level Security (RLS):**
  - Enable RLS (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY`) on every table in exposed schemas.
  - Wrap auth calls as `(select auth.uid())` inside policies so Postgres evaluates once per query instead of per row.
  - Index every column referenced in RLS predicates (`tenant_id`, `user_id`) — unindexed RLS columns trigger full table scans.
- **Neon & Serverless Postgres:** Use pooled connection strings (PgBouncer transaction pooling) for serverless functions and direct connection strings for schema migrations; leverage Neon branching for isolated preview/CI test databases.

## 2. MySQL, SQLite, MongoDB, Redis, Firebase & DynamoDB
- **MySQL:** InnoDB engine, `utf8mb4` charset + `utf8mb4_0900_ai_ci`, `STRICT_TRANS_TABLES`, explicit foreign keys, avoid large `OFFSET` pagination (use keyset/cursor pagination).
- **SQLite:** Enable `PRAGMA journal_mode = WAL;`, `PRAGMA foreign_keys = ON;`, `PRAGMA busy_timeout = 5000;`, `PRAGMA synchronous = NORMAL;` for high-concurrency reads with safe durability.
- **MongoDB:** Enforce JSON Schema validation at collection level, embed 1:few bounded subdocuments, reference 1:many/unbounded collections (prevent 16MB document bloat), follow the **ESR rule** (Equality -> Sort -> Range) for compound indexes.
- **Redis:** Set explicit TTLs on every cache key, use namespace prefixes (`app:v1:user:{id}`), avoid `KEYS *` in production (use `SCAN`), use atomic Lua scripts or `MULTI/EXEC` for rate limiters and locks, and configure `maxmemory-policy`.
- **Firebase / Firestore:** Denormalize read views intentionally, lock down **Firestore Security Rules** with least-privilege rules tested against the Firebase Emulator Suite (never leave `allow read, write: if true`!), and maintain composite `firestore.indexes.json`.
- **DynamoDB:** Model strictly from known access patterns (PK + SK + sparse GSIs), design high-cardinality partition keys to prevent hot partitions, use `ConditionExpression` for optimistic concurrency/idempotency, and never run `Scan` in production request paths.

## 3. Prisma & Drizzle ORM Discipline
- **Prisma:** Keep `schema.prisma` migrations tracked in git (`prisma migrate deploy` in production, never `db push`), always narrow `select` / `include` to prevent over-fetching, use singleton client caching in dev/serverless, and avoid loops of `await prisma.x.findUnique` (batch with `in` or relational joins).
- **Drizzle:** Co-locate typed SQL schemas with explicit `.index()` and foreign key `.references()`, use prepared statements for hot paths, explicit transactions (`db.transaction`), and review generated SQL migrations before running in production.
