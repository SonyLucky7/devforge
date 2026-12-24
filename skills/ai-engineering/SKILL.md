---
name: ai-engineering
description: Use when building LLM applications, RAG pipelines, vector search, embeddings, AI agents, tool calling, MCP servers or clients, structured outputs, streaming, model routing/fallbacks, multimodal apps, fine-tuning, quantization, AI evaluations, observability, or cost optimization.
license: MIT
metadata:
  module: ai-engineering
  tier: optional-heavy
  version: "1.0.0"
  references: "references/token-and-model-guides/llm-internals-and-context-budgeting.md"
---

# AI Engineering

## Core Principle
Treat LLM outputs as untrusted, probabilistic computation. Engineer around structured schemas, deterministic verification, retrieval grounding, automated evaluations, cost ceilings, and strict tool-call security — never ship prompt-driven features on vibes alone.

## Volatility Rule (Critical)
**Never hardcode assumed model IDs, prices, context window limits, or SDK parameters from memory.** Always check the provider's current official documentation (OpenAI, Anthropic, Google Gemini, open-weights hosts) or installed SDK types before writing integration code.

## Production AI Architecture
1. **Model Selection, Routing & Fallbacks:**
   - Match model tier to task complexity: fast/cheap models for classification, extraction, and routing; frontier reasoning models for architecture, code synthesis, and complex audits.
   - Wrap provider SDKs behind a thin internal gateway supporting timeouts, bounded retries on `429`/`5xx`, fallback models, per-tenant rate/cost caps, and streaming (`SSE`).
2. **Structured Outputs & Tool Calling:**
   - Use provider-native JSON Schema / Structured Outputs validated locally with Zod/Pydantic — never rely on fragile regex parsing of prose.
   - Design narrow, deterministic tool schemas with explicit parameter descriptions, least-privilege scopes, and server-side argument validation (treat tool inputs from LLMs as untrusted user input!).
3. **Model Context Protocol (MCP):**
   - Separate **Tools** (side-effecting or parameterized actions), **Resources** (read-only URI-addressable context), and **Prompts** (reusable templates).
   - Return concise, schema-consistent responses with actionable error messages; enforce explicit authn/authz and human approval gates for destructive write tools.
4. **RAG & Vector Retrieval:**
   - Use hybrid retrieval (dense embeddings + BM25 lexical search) + metadata filtering (tenant/ACL filters **before** ranking!) + reranking when precision matters.
   - Chunk by semantic/structural boundaries (headings, AST blocks) with citation metadata (source URI, section, chunk hash) so outputs can be grounded and audited.
5. **Multimodal, Fine-Tuning & Quantization:**
   - Only fine-tune after prompt engineering, structured outputs, and RAG hit measurable ceilings and you have a curated golden dataset + eval benchmark.
   - When deploying open-weights models (quantization: FP8, AWQ/GPTQ INT4, GGUF), benchmark accuracy degradation against your task evals, not generic perplexity.
6. **Evaluations, Observability & AI Safety:**
   - Build automated eval suites (golden inputs, deterministic assertions + rubric graders) running in CI before deploying prompt or model changes.
   - Log trace IDs, prompt versions, model IDs, latency (TTFT / total), input/output/cached tokens, and cost per request (redacting PII).
   - Defend against direct & indirect prompt injection, tool abuse, and data exfiltration (see `skills/security-engineering/SKILL.md`).

## Deep Reference (Load On Demand)
Read `references/token-and-model-guides/llm-internals-and-context-budgeting.md` for transformer mechanics, tokenization, RAG pipelines, MCP server patterns, and eval design.
