# Contributing, Custom Modules & New Agent Adapters

Contributions to **UACMS** (`https://github.com/SonyLucky7/devforge`) are welcome! Every contribution must preserve cross-agent pure-Markdown portability, security hygiene, license compliance, and automated verification.

---

## 1. Building a Custom Skill Module

1. Create `skills/<your-module-id>/SKILL.md` (lowercase alphanumeric + hyphens, `<= 64` chars).
2. Add valid AgentSkills v1 YAML frontmatter:
   ```yaml
   ---
   name: your-module-id
   description: Use when [concrete triggering conditions and symptoms — never summarize workflow].
   license: MIT
   metadata:
     module: your-module-id
     tier: domain
     version: "1.0.0"
     references: "references/technology-guides/your-guide.md"
   ---
   ```
3. Keep the skill concise (`< 1,800` estimated tokens); place large framework tables or API checklists inside `references/`.
4. Register the module in `skills/catalog.json` with keywords, tier (`core`, `domain`, or `optional-heavy`), token/size estimates, references, and upstream provenance.
5. Add routing test cases in `tests/router/task-router.test.ts`.
6. Regenerate checksums and run the full verification suite:
   ```bash
   npm run update:checksums
   npm run verify
   ```

---

## 2. Creating a New AI Coding Agent Adapter

1. Add a new entry to `agents/agent-registry.json` following `AgentDefinitionSchema` (`installer/types.ts`):
   - Set `supportLevel: "experimental"` until verified end-to-end against the real agent runtime.
   - Specify exact `projectSkillsDir`, `globalSkillsDir`, `detection` markers (`homeMarkers`, `projectMarkers`, `envVars`, `commands`), `adapterType`, `versionCompatibility`, and `uninstallStrategy`.
2. If the agent needs a new companion rule template, add it under `agents/templates/` and wire its rendering logic in `agents/adapters/index.ts`.
3. Verify it passes the automated compatibility suite across project, idempotent re-install, global, and safe uninstall:
   ```bash
   npm run test:compat
   npm run verify
   ```

---

## 3. Security & Licence Rules for Pull Requests

- **Zero executable scripts** inside `core/`, `skills/`, or `references/`.
- **Never copy unlicensed or ShareAlike (`CC-BY-SA`, `GPL`/`AGPL`) text verbatim.** Author original MIT-licensed instructions and update `LICENCE_AUDIT.md`, `THIRD_PARTY_NOTICES.md`, and `ATTRIBUTION.md` when citing permissively licensed references.
- **All checks must pass before merge:** `npm run verify` + `npm audit` (0 vulnerabilities).
