# Context Manager

Context is a finite, degrading computational resource. Treat every token injected into the prompt as a deliberate engineering cost.

---

## Core Context Principles

1. **Progressive Disclosure First:** Keep only active phase instructions and directly relevant code in working context. Never paste entire repositories or all 23 skill files.
2. **Compress Tool Outputs Before Reasoning:** Following noise-reduction engineering (inspired by Headroom-style output filtering):
   - Filter verbose logs, test runs, and directory listings to failure lines, stack frames, and counts.
   - Read targeted line ranges instead of dumping 2,000-line files when only a single function matters.
   - Summarize completed exploration findings into compact structured notes instead of re-reading raw files.
3. **Mitigate Context Degradation ("Lost in the Middle"):**
   - Place critical constraints, active goal, and acceptance criteria near the top or bottom of working state.
   - Eliminate duplicate instructions and stale drafts once superseded.
4. **Token Estimation Discipline:**
   - Treat `~4 characters ≈ 1 English token` ONLY as a coarse heuristic (code, JSON, and non-English scripts are denser: ~2.5–3.5 chars/token).
   - Before large multi-file reads or batch generations, estimate token impact and batch/filter accordingly.
   - Use real tokenizer libraries (`tiktoken`, provider `countTokens` APIs) whenever building production AI features that depend on exact token budgets.

---

## Output Verbosity Modes

Support three intentional communication modes (incorporating ultra-concise token-saving discipline when requested):

| Mode | Trigger | Behaviour |
| :--- | :--- | :--- |
| **Standard (Default)** | Normal tasks | Concise technical prose, crisp summaries, full code/diffs without fluff |
| **Compact / Token-Saver** | User requests brief/terse/caveman mode or tight output budget | Telegraph-dense bullet replies, zero filler/pleasantries, full technical rigor preserved (never cut validation, security, or code accuracy) |
| **Deep Audit** | Architecture specs, security reports, postmortems | Structured sections, explicit trade-offs, evidence tables, exact file/line references |

---

## Long-Session Checkpointing & Compaction Recovery

For sessions spanning 10+ tool calls or multiple phases (inspired by persistent session-memory patterns):

1. **Maintain a compact working checkpoint** containing:
   - Goal & non-negotiable constraints
   - Architectural decisions made (and why)
   - Files created/modified so far
   - Verification results (commands run + pass/fail status)
   - Remaining ordered tasks & blockers
2. **After context compaction:** Re-read the active checkpoint, `git status`, and only the specific files required for the immediate next step — do not re-ingest the entire repository.
3. **Subagent Handoffs:** Pass a structured brief (`goal`, `owned paths`, `interfaces/contracts`, `constraints`, `verification command`) rather than dumping full conversation transcripts.
