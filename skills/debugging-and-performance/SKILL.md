---
name: debugging-and-performance
description: Use when diagnosing bugs, crashes, flaky tests, production incidents, stack traces, memory leaks, high latency, slow database queries, bundle bloat, Core Web Vitals regressions, or concurrency/deadlock issues.
license: MIT
metadata:
  module: debugging-and-performance
  tier: core
  version: "1.0.0"
  references: "references/technology-guides/databases-and-orms.md, references/technology-guides/web-frameworks.md"
---

# Debugging & Performance Engineering

## Core Principle
**Measure and isolate root cause before changing code.** Guessing fixes masks symptoms, introduces regressions, and wastes time.

## Systematic 4-Phase Root-Cause Debugging
1. **Reproduce & Observe:**
   - Capture the exact error message, stack trace, inputs, environment/versions, and minimal reproduction steps.
   - Read the actual failing code path and upstream caller chain — never assume from memory.
2. **Isolate & Hypothesize:**
   - Narrow the failure boundary using binary search (`git bisect`, targeted logging, tracing request IDs, checking recent deploys/config/dependency diffs).
   - Form a single falsifiable hypothesis ("Query X scans 2M rows because column Y lacks composite index" or "Race condition between cleanup and async fetch").
3. **Test & Fix Root Cause:**
   - Write a failing automated regression test that reproduces the exact bug *before* patching.
   - Fix the underlying defect (not a `try/catch` silencer or blind retry); verify the regression test and full suite pass.
4. **Prevent Recurrence:**
   - Add defensive assertions/validation at the boundary and scan for sibling bugs across the codebase.

## Performance Profiling & Optimization Playbook
Never optimize blindly — establish a **quantitative baseline** first, optimize the #1 bottleneck, then re-measure:

| Bottleneck Layer | Measurement Tool | Highest-Leverage Fixes |
| :--- | :--- | :--- |
| **Frontend / Core Web Vitals** | Lighthouse, Chrome DevTools Performance/Coverage, bundle analyzer | Eliminate request waterfalls, code-split heavy chunks, optimize LCP hero images (priority/preload/AVIF/WebP), reserve dimensions for CLS=0, defer non-critical JS for INP |
| **Memory Leaks (Node / Browser)** | Heap snapshots diff (3-snapshot technique), `--inspect`, DevTools Memory | Clean up event listeners, timers, subscriptions, closures, unbounded caches (use LRU/WeakMap) |
| **Backend CPU / Concurrency** | Flamegraphs (`0x`, `pprof`, `py-spy`, `perf`), OpenTelemetry traces | Batch I/O, remove sync blocking on event loop, bound concurrency pools, cache expensive pure computations |
| **Database Latency** | `EXPLAIN (ANALYZE, BUFFERS)`, `pg_stat_statements`, slow-query log | Eliminate N+1 loops, add targeted composite/partial indexes, select minimal columns, keyset pagination, connection pooling |
