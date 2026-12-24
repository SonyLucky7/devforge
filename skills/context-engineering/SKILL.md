---
name: context-engineering
description: Use when optimizing LLM context windows, managing token budgets, preventing context degradation, designing progressive disclosure, implementing prompt caching, compressing tool outputs, managing long-running coding sessions, checkpointing, agent memory, or multi-agent context handoffs.
license: MIT
metadata:
  module: context-engineering
  tier: core
  version: "1.0.0"
  references: "references/token-and-model-guides/llm-internals-and-context-budgeting.md"
---

# Context Engineering & Model Behaviour

## Core Principle
An LLM is a stateless next-token predictor — it has **zero memory between calls**. Everything the model "knows" in a turn is strictly the token sequence assembled into that call's context window (system instructions + tool definitions + conversation history + retrieved files + tool results). Quality degrades well before the nominal context limit is reached.

## How Models & Tokens Actually Work
1. **Next-Token Prediction & Attention:** Each output token attends over all prior tokens in the prompt. Adding noisy, redundant, or contradictory context dilutes attention and causes **"lost-in-the-middle"** failures where instructions buried mid-context are ignored.
2. **Tokenization Reality:** Subword tokenizers (BPE/SentencePiece) split words, whitespace, punctuation, and code syntax unevenly. `~4 chars/token` is ONLY a rough English prose estimate — code, minified JSON, stack traces, and non-Latin text consume significantly more tokens per character. Use real tokenizers (`tiktoken` / provider token-count endpoints) whenever exact accounting is required.
3. **Cost & Latency Economics:** Total cost = input tokens + cached-input read/write tokens + output tokens (output tokens are typically 3–5× more expensive and dominate latency). Never invent model context limits or pricing — verify current official provider docs.

## Six Pillars of Token-Efficient Engineering
1. **Progressive Disclosure (L0 -> L1 -> L2 -> L3):**
   - Keep always-loaded metadata tiny (descriptions only). Load full instructions and deep reference files *only* when a task activates that domain.
2. **Tool-Output & Log Compression (Headroom Discipline):**
   - Never dump 5,000-line test logs, raw `node_modules` listings, or entire minified bundles into context. Filter to failing assertions, top stack frames, and summary counts before reasoning.
3. **Prompt Caching Architecture:**
   - Keep stable prefixes (system prompt, tool schemas, static architecture overview) byte-identical at the start of the prompt; place volatile user state and recent tool outputs at the end to maximize prefix cache hits.
4. **RAG Over Raw Pasting:**
   - Index large docs and codebases for targeted lookup (`grep`/AST/symbol search/vector retrieval) instead of pasting whole directories into conversation history.
5. **Long-Session Checkpointing & Persistent Memory:**
   - Periodically distill completed phases into a compact structured checkpoint: *Goal -> Decisions Made -> Modified Files -> Verified Results -> Remaining Steps*.
   - After compaction, recover state from the checkpoint + `git status` + targeted reads — never re-ingest old raw transcripts.
6. **Multi-Agent Handoffs & Output Economy:**
   - Hand subagents clean, scoped briefs (goal, owned files, contracts, verification command), not raw parent history.
   - Support concise output mode when requested: eliminate filler prose while keeping code, security, and verification 100% intact.

## Deep Reference (Load On Demand)
Read `references/token-and-model-guides/llm-internals-and-context-budgeting.md` for attention mechanics, compression algorithms, memory tiers, and token-budget worksheets.
