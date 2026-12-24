---
name: deployment-and-scaling
description: Use when planning production releases, zero-downtime deployments, canary or blue-green rollouts, database migration safety, horizontal or vertical scaling, CDN/edge caching, SLOs, backups, or disaster recovery.
license: MIT
metadata:
  module: deployment-and-scaling
  tier: domain
  version: "1.0.0"
  references: "references/deployment-guides/cloud-devops-and-scaling.md"
---

# Deployment & Scaling Engineering

## Core Principle
Every production change must be **repeatable, observable, zero-downtime, and cleanly reversible in minutes**.

## Safe Release & Rollout Patterns
1. **Pre-Deploy Readiness Checklist:**
   - Environment variables validated at startup via strict schema (fail fast on missing config).
   - Database migrations backward-compatible with both the previous (`N-1`) and new (`N`) application versions so rollback never breaks schema expectations.
   - Smoke tests, synthetic health checks, and rollback target artifact verified before shifting traffic.
2. **Progressive Delivery:**
   - **Rolling Updates:** Ensure `maxUnavailable: 0` (or bounded), readiness probes passing before routing traffic, and graceful connection draining on `SIGTERM`.
   - **Blue-Green / Canary Rollouts:** Shift 5% -> 25% -> 100% traffic while watching error rate, P95/P99 latency, and saturation; automate rollback on SLO breach.
   - **Feature Flags:** Decouple code deployment from feature launch for risky changes, progressive exposure, and instant kill switches.

## Scaling & Resilience Architecture
1. **Horizontal vs Vertical Scaling:**
   - Keep application servers stateless (externalize sessions, caches, and uploaded files to Redis/DB/object storage) so instances scale horizontally behind load balancers.
   - Scale read-heavy databases via query/index tuning -> caching (CDN + Redis) -> read replicas -> partitioning/sharding only when measured limits demand it.
2. **Autoscaling & Traffic Spikes:**
   - Autoscale on leading indicators (request concurrency, queue lag, CPU) with sensible min/max bounds, cooldown windows, and rate-limiting / load-shedding backpressure to survive flash crowds.
3. **SLOs, Backups & Disaster Recovery:**
   - Define explicit **RPO** (acceptable data loss window) and **RTO** (recovery time target).
   - Automate encrypted backups + point-in-time recovery (PITR) and **run scheduled restore drills** — an untested backup is not a backup.

## Deep Reference (Load On Demand)
Read `references/deployment-guides/cloud-devops-and-scaling.md` for rollout manifests, scaling playbooks, and DR runbooks.
