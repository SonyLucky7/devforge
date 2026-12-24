# LLM Internals, Context Engineering & Token Budgeting Reference

---

## 1. Fundamental LLM Mechanics
1. **Autoregressive Next-Token Prediction:** Transformer models map an input sequence of token IDs `[t_1, ..., t_n]` through embedding layers and multi-head self-attention blocks to a probability distribution over the next token `t_{n+1}`. Between API requests, the model retains **zero persistent memory** — every session's "knowledge" is exclusively the tokens provided in the request payload.
2. **Tokenization Nuances:** Subword tokenizers (BPE / SentencePiece / Tiktoken) vary across model families.
   - English prose averages roughly ~3.5–4.2 characters per token (rough heuristic ONLY).
   - Source code, JSON, YAML, URLs, indentation, and non-Latin scripts typically average ~2.0–3.2 characters per token.
   - **Rule:** Never rely on char/4 for billing enforcement or hard context truncation — use the provider's official tokenizer library or `countTokens` API endpoint.
3. **Attention & Context Degradation:**
   - Effective recall degrades long before the theoretical maximum context window ("context rot" / "lost in the middle").
   - Irrelevant tool dumps, stale error loops, and contradictory rules directly lower reasoning accuracy and increase cost & Time-to-First-Token (TTFT).

## 2. Token Budgeting & Cost Engineering
- **Always Check Live Provider Docs:** Model IDs, context limits, rate limits, batch discounts, and per-million token prices change frequently — verify official docs (OpenAI, Anthropic, Google AI) before shipping.
- **Prompt Caching Design:**
  - Structure messages strictly from **most static -> most dynamic**:
    1. System instructions & core policies (static — cached)
    2. Tool schemas & static codebase summary (static — cached)
    3. Prior conversation turns (append-only prefix — cached)
    4. Latest user message & fresh tool results (dynamic — uncached)
  - Never insert volatile timestamps or random IDs into the static prefix, or you invalidate prefix caches on every turn.
- **Progressive Disclosure Savings:** Loading a 900-token router + 2 domain modules (~1,800 tokens) instead of a 60,000-token monolithic prompt cuts per-turn skill context overhead by **>95%** while improving instruction adherence.

## 3. Tool-Output Compression, Memory & Compaction Recovery
1. **Pre-Context Filtering (Headroom Strategy):** Strip ANSI color codes, deduplicate repetitive log lines, truncate large tables/arrays with explicit counts (`... 412 more rows omitted`), and keep only failing test blocks and top stack frames.
2. **Three-Tier Agent Memory:**
   - **Working Memory:** Current context window (active goal, current files, immediate tool results).
   - **Session Checkpoint Memory:** Structured handoff notes summarizing decisions, modified files, verified commands, and open tasks (survives compaction).
   - **Long-Term External Memory (RAG / DB / Knowledge Graph):** Indexed docs, ADRs, and repository symbols retrieved on demand.
3. **Compaction Recovery Protocol:** When context compacts, immediately reload: (a) active checkpoint/plan, (b) `git status --short`, and (c) only the exact target files for the next step.

## 4. RAG, MCP & Automated Evals
- **RAG Pipeline:** Structure-aware chunking (300–800 tokens + metadata headers) -> Hybrid dense + BM25 search -> Pre-filter ACLs -> Optional cross-encoder rerank -> Grounded prompt requiring inline citations & "insufficient evidence" fallback.
- **MCP Server Best Practices:** Deterministic tool names, strict JSON Schema descriptions, bounded payload sizes (paginate large lists), zero ambient secrets leaked in tool errors, explicit confirmation for write/destructive actions.
- **Eval Harness:** Build 20–100 representative test cases (happy paths + adversarial/edge cases) evaluated on every prompt/model change with deterministic checks (JSON schema, exact routing match, citation validity, latency, token budget).
