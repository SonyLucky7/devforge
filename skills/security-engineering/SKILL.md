---
name: security-engineering
description: Use when performing security audits, threat modeling, OWASP Top 10 / ASVS reviews, fixing vulnerabilities (SQLi, XSS, CSRF, SSRF, IDOR, broken auth), managing secrets, auditing dependencies/supply chain, securing containers/cloud/AI prompt injection, or conducting authorized static/binary inspection.
license: MIT
metadata:
  module: security-engineering
  tier: core
  version: "1.0.0"
  references: "references/security-standards/owasp-asvs-and-ai-security.md"
---

# Security Engineering

## Core Principle
Security is a mandatory engineering gate, never an afterthought. Assume every external boundary is hostile, verify every finding with concrete evidence, fail closed on authorization, and never expose secrets or execute untrusted code.

## Multi-Phase Security Audit Methodology
1. **Scope & Threat Model (STRIDE + Trust Boundaries):**
   - Map entry points (HTTP routes, webhooks, GraphQL, WebSockets, CLI args, file uploads, LLM tools, CI pipelines), assets (PII, credentials, funds, tenant isolation), and trust boundaries.
2. **Systematic Vulnerability Review (OWASP Top 10 & ASVS):**
   - **Broken Access Control (IDOR/BOLA/Privilege Escalation):** Verify server-side ownership & role checks on *every* endpoint, query, and RLS policy.
   - **Injection (SQLi, Command, NoSQL, LDAP, Template, Path Traversal):** Parameterized queries only, `execFile` with arg arrays (never shell string interpolation), canonicalized `path.resolve` containment checks, symlink escape protection.
   - **XSS, CSRF & SSRF:** Context-aware escaping, strict CSP, `HttpOnly; Secure; SameSite` cookies + CSRF tokens on state changes, egress allowlists blocking private IP/metadata ranges (`169.254.169.254`, `127.0.0.0/8`, `10.0.0.0/8`, `::1`) on server-side fetches.
   - **Authentication & Cryptography:** Argon2id/bcrypt passwords, constant-time HMAC/token comparisons (`crypto.timingSafeEqual`), modern AEAD encryption (AES-256-GCM / ChaCha20-Poly1305), short-lived tokens with rotation.
3. **Static Analysis, Variant Analysis & Differential Review:**
   - When one vulnerability is found, perform **variant analysis** across the entire codebase (grep/Semgrep/CodeQL patterns) to eliminate every sibling instance.
   - On PR/differential reviews, scrutinize auth middleware changes, schema relaxations, new dependencies, CI workflow edits, and deserialization paths.
4. **Supply Chain, Containers, Cloud & AI Security:**
   - Pin lockfiles, run dependency vulnerability audits (`npm audit`, `pip-audit`, `cargo audit`), inspect third-party install scripts before trusting, never execute uninspected GitHub scripts.
   - Run containers as non-root with read-only rootfs, minimal base images, dropped Linux capabilities, and least-privilege IAM.
   - **AI / LLM Security:** Separate untrusted retrieved/user text from system instructions, enforce strict tool-call argument schemas and human confirmation for destructive writes, strip hidden prompt-injection directives, and prevent cross-tenant RAG leakage.
5. **Authorized Binary / Bundle Inspection Only:**
   - Only reverse-engineer or inspect shipped artifacts, binaries, or bundles for software the user owns or has explicit written authorization to analyze; never assist unauthorized bypasses or piracy.

## Non-Negotiable Security Safeguards
- Never log, print, hardcode, or commit API keys, tokens, private keys, `.env` values, or raw user credentials.
- Every finding must be independently verified (exact file, line, reproduction path, impact, concrete remediation, and regression test).
- Security-sensitive operations require explicit user confirmation.

## Deep Reference (Load On Demand)
Read `references/security-standards/owasp-asvs-and-ai-security.md` for complete OWASP/ASVS checklists, Semgrep/CodeQL audit rules, and AI threat mitigations.
