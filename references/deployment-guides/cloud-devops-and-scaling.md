# Cloud, DevOps, CI/CD & Scaling Reference

---

## 1. Hardened Multi-Stage Dockerfile Template (Node/TS Example)
```dockerfile
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup -S app && adduser -S app -G app
COPY --from=build --chown=app:app /app/dist ./dist
COPY --from=build --chown=app:app /app/node_modules ./node_modules
COPY --from=build --chown=app:app /app/package.json ./package.json
USER app
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s CMD wget -qO- http://127.0.0.1:3000/healthz || exit 1
CMD ["node", "dist/server.js"]
```

## 2. CI/CD Pipeline Standards (GitHub Actions / GitLab CI)
- **Strict Permissions:** Always set `permissions: { contents: read }` at workflow top level; grant write scopes only to the specific release job.
- **Concurrency:** Cancel superseded PR runs (`concurrency: { group: ci-${{ github.ref }}, cancel-in-progress: true }`), never cancel in-progress production deploys.
- **Mandatory Gates:** `typecheck -> lint -> unit/integration tests -> dependency/security audit -> production build -> artifact/container scan -> staged deploy`.
- **Secrets & OIDC:** Prefer short-lived OIDC federation (AWS IAM Role, GCP Workload Identity, Azure Federated Credentials) over static long-lived secrets.

## 3. Kubernetes & Terraform Hygiene
- **Kubernetes:** Non-root `runAsNonRoot: true`, `readOnlyRootFilesystem: true`, `capabilities.drop: ["ALL"]`, explicit CPU/RAM requests & limits, separate `livenessProbe` and `readinessProbe`, `HorizontalPodAutoscaler`, and `PodDisruptionBudget`.
- **Terraform / OpenTofu:** Encrypted remote backend with state locking (S3+lockfile / GCS / Terraform Cloud), modular environment separation, automated `terraform fmt -check`, `terraform validate`, `tfsec`/`checkov` static scan, and PR plan approval before apply.

## 4. Reverse Proxy (Nginx) & Edge Hardening
- Enforce HTTPS + TLS 1.2/1.3, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `client_max_body_size` cap, upstream `proxy_connect_timeout` / `proxy_read_timeout`, and WebSocket `Upgrade` headers only on explicit WS paths.
- **Cloudflare / Vercel:** Leverage edge caching for static/public GETs with explicit `Cache-Control` and `stale-while-revalidate`; never cache authenticated user payloads at shared edge nodes.

## 5. Scaling, Monitoring & Disaster Recovery
- **Golden Signals:** Latency (P50/P95/P99), Traffic (RPS), Errors (`5xx` rate), Saturation (CPU, memory, DB pool wait, queue lag).
- **Zero-Downtime DB Rollouts:** Expand (add nullable col/table + dual-write) -> Backfill in throttled batches -> Switch reads/writes -> Contract (drop legacy col in subsequent release).
- **Backup & DR Checklist:** Encrypted daily snapshots + continuous WAL/PITR archiving, cross-region replication for critical data, documented RPO/RTO targets, and quarterly automated restore verification in an isolated staging environment.
