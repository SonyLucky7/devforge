---
name: devops-and-cloud
description: Use when configuring Git workflows, Docker, Kubernetes, Terraform/IaC, CI/CD pipelines, GitHub Actions, GitLab CI, Linux/shell automation, Nginx reverse proxies, AWS, Azure, GCP, Cloudflare, Vercel, or observability (monitoring, logging, tracing, alerting).
license: MIT
metadata:
  module: devops-and-cloud
  tier: domain
  version: "1.0.0"
  references: "references/deployment-guides/cloud-devops-and-scaling.md"
---

# DevOps & Cloud Infrastructure

## Core Principle
Make every environment reproducible as code, automate verification on every commit, minimize container and IAM blast radius, and instrument observability before traffic hits production.

## Containerization & Orchestration
1. **Production Dockerfiles:**
   - Multi-stage builds (builder -> minimal distroless/alpine/slim runtime).
   - Pin base image tags/digests, copy lockfiles first for layer caching, run as an explicit non-root `USER`, include `HEALTHCHECK`, and maintain `.dockerignore` (exclude `.git`, `.env`, `node_modules`, secrets).
2. **Kubernetes & Platform Engineering:**
   - Set explicit CPU/memory `requests` and `limits`, `livenessProbe` + `readinessProbe`, `PodDisruptionBudget`, non-root `securityContext` (`readOnlyRootFilesystem: true`, `allowPrivilegeEscalation: false`), and externalized Secrets (never plaintext ConfigMaps).
3. **Infrastructure as Code (Terraform / OpenTofu):**
   - Remote locked state with encryption, isolated workspaces/modules per environment (`dev`/`staging`/`prod`), `plan` review in PRs before `apply`, strict least-privilege IAM roles, and zero hardcoded credentials.

## CI/CD & Edge/Cloud Platforms
- **CI Pipelines (GitHub Actions / GitLab CI):** Fast fail-early stages: `lint + typecheck -> unit/integration tests -> security/dependency audit -> build artifact -> deploy`. Pin third-party Actions to full commit SHAs where security-critical, set minimal `permissions:`, and use OIDC federation instead of long-lived cloud access keys.
- **Reverse Proxies (Nginx / Caddy / Cloud Load Balancers):** TLS 1.2/1.3, HSTS, security headers, request body limits, graceful upstream timeouts, gzip/brotli compression, and real-IP forwarding hygiene.
- **Cloud & Edge (AWS / Azure / GCP / Cloudflare Workers / Vercel):** Prefer managed data stores and serverless/edge primitives when they eliminate operational toil; validate platform bindings (`wrangler.jsonc`, `vercel.json`, IAM policies) and avoid accidental public bucket exposure.

## Observability Triad
- **Structured Logs:** JSON with `timestamp`, `level`, `service`, `requestId`, `traceId` — zero secrets or raw PII.
- **Metrics (RED / USE):** Request Rate, Error rate, Duration (P50/P95/P99) + CPU/Memory/DB connections/Queue depth.
- **Distributed Tracing (OpenTelemetry):** Propagate trace context across HTTP, queues, and DB calls; configure actionable alerts tied to user-visible symptoms (error budget burn), not noisy CPU spikes.

## Deep Reference (Load On Demand)
Read `references/deployment-guides/cloud-devops-and-scaling.md` for production Dockerfile, GitHub Actions, Terraform, Nginx, and Kubernetes templates.
