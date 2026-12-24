---
name: database-engineering
description: Use when designing schemas, writing queries, tuning slow SQL, managing migrations, indexing, backups, replication, or working with PostgreSQL, MySQL, SQLite, MongoDB, Redis, Supabase, Neon, Firebase, DynamoDB, Prisma, or Drizzle.
license: MIT
metadata:
  module: database-engineering
  tier: domain
  version: "1.0.0"
  references: "references/technology-guides/databases-and-orms.md"
---

# Database Engineering

## Core Principle
Let the database enforce data integrity (types, NOT NULL, foreign keys, unique & check constraints), design indexes around actual query access patterns, evolve schemas with zero-downtime expand-contract migrations, and prove query performance with `EXPLAIN (ANALYZE, BUFFERS)`.

## Data Modeling & Integrity
1. **Choose the Right Store:**
   - **PostgreSQL (incl. Supabase, Neon):** Default relational workhorse (ACID, JSONB, partial/GIN indexes, Row-Level Security, `pgvector`, full-text search).
   - **SQLite:** Embedded, edge, desktop, mobile, and fast single-node apps (enable `WAL` mode + `PRAGMA foreign_keys = ON`).
   - **MySQL:** Proven OLTP relational store (InnoDB, `utf8mb4`, strict SQL mode).
   - **MongoDB:** Schema-validated document workloads where aggregate-level access dominates; index query predicates and bound embedded arrays.
   - **Redis:** Low-latency cache, rate limiting, sessions, pub/sub, sorted sets — always set explicit TTLs and eviction policies.
   - **DynamoDB / Firestore (Firebase):** Single-table or document-collection serverless scaling designed strictly around known access patterns + strict Security Rules / IAM.
2. **Relational Hygiene:**
   - Use immutable primary keys (`BIGINT GENERATED ALWAYS AS IDENTITY` or time-ordered `UUIDv7`), UTC timestamps (`TIMESTAMPTZ`), explicit `NUMERIC` for money (never floating point!), and database-enforced foreign keys & unique constraints.
   - On Supabase/multi-tenant Postgres: enable **Row-Level Security (RLS)** on every exposed table, index columns referenced inside RLS policies (`user_id`, `org_id`), and wrap `auth.uid()` in `(select auth.uid())` so the planner caches it per statement.

## Indexing, Query Optimization & ORMs (Prisma / Drizzle)
1. **Diagnose Before Guessing:** Capture real slow queries (`pg_stat_statements`) and run `EXPLAIN (ANALYZE, BUFFERS)`. Look for sequential scans on large tables, row-estimate mismatches, heap fetches, and N+1 query loops.
2. **Index Design:** Composite B-tree column order = equality columns first, range/sort columns last; use partial indexes for hot subsets (`WHERE deleted_at IS NULL`); never over-index write-heavy tables without measuring write amplification.
3. **ORM Discipline:** Use explicit field selection (`select`), cursor pagination over deep `OFFSET`, batched queries/joins instead of N+1 loops, and connection pooling (PgBouncer / Neon pooler / Prisma Accelerate) in serverless runtimes.
4. **Zero-Downtime Migrations & Backups:**
   - Use **Expand -> Backfill -> Switch -> Contract** for breaking column/table changes; create indexes `CONCURRENTLY` in Postgres to avoid write locks.
   - Verify automated PITR backups, periodic restore drills, and read-replica lag tolerance.

## Deep Reference (Load On Demand)
Read `references/technology-guides/databases-and-orms.md` for Postgres/Supabase/Neon/MongoDB/Redis/Firebase/DynamoDB/Prisma/Drizzle checklists and SQL tuning templates.
