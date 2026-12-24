# Progressive Skill Loader

UACMS uses a **4-level progressive disclosure ladder** so agents get deep expertise at minimal token cost.

---

## The 4 Loading Levels

| Level | Artifact | Typical Token Budget | When Loaded |
| :--- | :--- | :---: | :--- |
| **L0 — Index** | Frontmatter `name` + `description` of `SKILL.md` | ~80 tokens | Always visible to the agent runtime |
| **L1 — Router** | Root `SKILL.md` + `core/master-router.md` + `core/task-classifier.md` | ~1,200 tokens | When UACMS activates on a task |
| **L2 — Domain Skill** | Specific `skills/<module>/SKILL.md` (1–4 active modules) | ~700–950 tokens each | Only for domains matched by the router |
| **L3 — Deep Guide** | Specific `references/<category>/<guide>.md` | ~1,500–3,000 tokens | Only when implementing framework/engine/standard specifics |

---

## Strict Loading Rules

1. **Load on Demand:** Do NOT read a `skills/<module>/SKILL.md` file unless the task requires that domain.
2. **Load L3 Selectively:** When reading a multi-technology guide (e.g., `references/technology-guides/game-engines.md`), read only the section matching the project's engine (e.g., Godot or Unity) rather than loading unrelated engines.
3. **Deduplicate:** Never re-read an unchanged skill or reference file already summarized in the current context.
4. **Release Completed Phase Context:** In T4 Full-Lifecycle builds, finish Phase A (planning/architecture) and record the spec/ADR before loading Phase B (frontend/backend/database) modules, then transition to Phase C (security/QA/deployment).
5. **Text-First Portability:** Every UACMS module is pure Markdown with zero required external runtime scripts, plugins, or Python hooks — guaranteeing identical loading behavior across Claude Code, Google Antigravity, Cursor, Codex, Gemini CLI, GitHub Copilot, OpenCode, Windsurf, Cline, Roo Code, Continue, and Zed.
