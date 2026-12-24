# Token & Context Optimization Guide

Context windows are finite and attention degrades long before nominal context limits. UACMS is architected from the ground up to maximize engineering depth while minimizing token consumption.

---

## 1. How Progressive Disclosure Cuts Context Overhead by 75–95%

| Strategy | Skill Tokens Loaded Per Turn | Problem |
| :--- | :---: | :--- |
| Monolithic prompt (all 23 domains + 13 guides) | ~38,000+ tokens | Wastes context, triggers "lost in the middle", slows TTFT, increases API cost |
| **UACMS Progressive Disclosure (L0 -> L1 -> L2 -> L3)** | **~1,800–4,500 tokens** | Loads only the router (~1,100 tok) + 1–4 matched skills (~700–950 tok each) + exact L3 guide section on demand |

Verify the real savings on any task using the built-in router:

```bash
npx universal-ai-coding route "Optimize a slow PostgreSQL query"
```

---

## 2. Token-Aware Engineering Practices Built Into UACMS

1. **Pre-Context Tool Compression (Headroom Discipline):** Filter verbose test runs, build logs, and `grep` outputs down to failing assertions, top stack frames, and counts before retaining them in reasoning.
2. **Optional Ultra-Concise Output Mode (Caveman Discipline):** When output token budgets or latency are tight, ask the agent for *compact/concise mode*—eliminating filler prose while preserving 100% code correctness, validation, and security checks.
3. **Phased Multi-Domain Loading:** For T4 full-lifecycle projects (e.g., e-commerce, SaaS, 3D mobile game), `core/master-router.md` splits work into Phase A (Plan/Architect) -> Phase B (Design/Build) -> Phase C (Verify/Harden/Ship) so no more than 4 domain modules occupy context simultaneously.
4. **Prompt Caching Prefix Stability:** Keep static system/skill instructions at the beginning of the prompt and volatile user turns/tool results at the end so provider prompt caches hit reliably.
5. **Compaction & Session Checkpointing:** Maintain structured handoff checkpoints (*Goal, Decisions, Touched Files, Test Evidence, Next Step*) so long coding sessions recover instantly after compaction.
6. **Honest Token Measurement:** UACMS treats `~3.5–4 chars/token` strictly as a coarse planning heuristic; production AI apps built with `skills/ai-engineering/SKILL.md` use real tokenizer libraries (`tiktoken`) or official provider token-counting endpoints.
