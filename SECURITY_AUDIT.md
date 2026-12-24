# UACMS Security Audit Report

Audit Date: **2026-12-24** | Scope: UACMS CLI Installer, 23 Skill Modules, 11 Deep Guides, and **52** Researched Upstream Repositories

---

## 1. Threat Model & Core Security Guarantees

The UACMS installer and skill library operate with the developer's local privileges and influence AI agent tool behavior. UACMS enforces **defense-in-depth**:

| Control | Implementation | Verification |
| :--- | :--- | :--- |
| **Zero Third-Party Script Execution** | UACMS never downloads, bundles, or runs shell/Python/postinstall scripts from external skill repos. All 23 skills are inert pure Markdown. | `scripts/security-audit.ts` + Vitest security suite |
| **Zero Runtime External Provider Dependency** | All skill knowledge is stored locally in UACMS. Installing never pulls arbitrary remote GitHub code. | Offline sandbox installer tests |
| **Path Traversal & Symlink Escape Prevention** | Every install/uninstall/backup target is canonicalized via `path.resolve` and verified to stay strictly within the authorized root; symlinks pointing outside target root are rejected. | `installer/platform.ts` + `installer/security.ts` + tests |
| **Prompt-Injection & Dangerous-Instruction Scanning** | Automated audit scans all Markdown skills and references for covert exfiltration, curl-pipe-shell payloads, credential harvesting, and prompt-override patterns. | `scripts/security-audit.ts` |
| **Atomic File Writes & Manifest Rollback** | Files are written via temp-file + atomic rename; existing user files are backed up with SHA-256 hashes before modification; uninstall removes *only* UACMS-managed entries. | `installer/backup.ts` + `installer/install.ts` + `installer/uninstall.ts` |
| **HTTPS-Only Remote Checks** | Optional update metadata checks enforce `https://` only and reject plain HTTP, file://, or private/link-local SSRF hosts. | `installer/security.ts` |
| **Dependency Supply-Chain Hygiene** | Minimal runtime dependencies (`commander`, `@clack/prompts`, `zod`, `picocolors`); `npm audit` verified at **0 vulnerabilities**. | `npm audit` in CI |
| **Zero Hidden Telemetry / Zero Credential Collection** | UACMS performs zero analytics beacons and never reads or transmits user tokens, SSH keys, or `.env` files. | Source inspection + security tests |

---

## 2. Upstream Repository Script & Hook Surface Audit

During Stage 1 research, **44 of 52** audited repositories contained executable scripts or lifecycle hooks. Because third-party scripts break cross-agent portability and create severe supply-chain risk, **UACMS excluded 100% of upstream scripts and hooks**, distilling only verified engineering knowledge as inert Markdown.

| Upstream Repository | Scripts Found | Hook Files | Root SPDX | Security Posture & UACMS Mitigation |
| :--- | ---: | ---: | :--- | :--- |
| [morluto/rea](https://github.com/morluto/rea) | 119 | 0 | `MIT` | High script surface (119 scripts, 0 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [mattpocock/skills](https://github.com/mattpocock/skills) | 5 | 0 | `MIT` | Moderate script surface (5 scripts) — scripts excluded; text-only distillation |
| [obra/superpowers](https://github.com/obra/superpowers) | 61 | 1 | `MIT` | High script surface (61 scripts, 1 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | 250 | 9 | `MIT` | High script surface (250 scripts, 9 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | 9 | 4 | `MIT` | High script surface (9 scripts, 4 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [anthropics/skills](https://github.com/anthropics/skills) | 77 | 0 | `NONE` | High script surface (77 scripts, 0 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) | 36 | 0 | `MIT` | Moderate script surface (36 scripts) — scripts excluded; text-only distillation |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 195 | 0 | `MIT` | High script surface (195 scripts, 0 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 922 | 1 | `Apache-2.0` | High script surface (922 scripts, 1 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [github/spec-kit](https://github.com/github/spec-kit) | 762 | 0 | `MIT` | High script surface (762 scripts, 0 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [garrytan/gstack](https://github.com/garrytan/gstack) | 91 | 1 | `MIT` | High script surface (91 scripts, 1 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 1 | 0 | `MIT` | Moderate script surface (1 scripts) — scripts excluded; text-only distillation |
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | 2 | 0 | `MIT` | Moderate script surface (2 scripts) — scripts excluded; text-only distillation |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 27 | 8 | `Apache-2.0` | High script surface (27 scripts, 8 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | 123 | 1 | `Apache-2.0` | High script surface (123 scripts, 1 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | 19 | 0 | `MIT` | Moderate script surface (19 scripts) — scripts excluded; text-only distillation |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | 243 | 18 | `Apache-2.0` | High script surface (243 scripts, 18 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 94 | 0 | `MIT` | High script surface (94 scripts, 0 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [tt-a1i/archify](https://github.com/tt-a1i/archify) | 31 | 0 | `Apache-2.0` | Moderate script surface (31 scripts) — scripts excluded; text-only distillation |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | 45 | 0 | `Apache-2.0` | Moderate script surface (45 scripts) — scripts excluded; text-only distillation |
| [KnowifyLab/Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 11 | 1 | `MIT` | High script surface (11 scripts, 1 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | 72 | 0 | `NOASSERTION` | High script surface (72 scripts, 0 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 41 | 0 | `MIT` | Moderate script surface (41 scripts) — scripts excluded; text-only distillation |
| [blader/humanizer](https://github.com/blader/humanizer) | 1 | 0 | `MIT` | Moderate script surface (1 scripts) — scripts excluded; text-only distillation |
| [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | 149 | 0 | `MIT` | High script surface (149 scripts, 0 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom) | 2016 | 2 | `Apache-2.0` | High script surface (2016 scripts, 2 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | 64 | 0 | `NONE` | High script surface (64 scripts, 0 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | 4 | 0 | `MIT` | Moderate script surface (4 scripts) — scripts excluded; text-only distillation |
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | 8 | 0 | `MIT` | Moderate script surface (8 scripts) — scripts excluded; text-only distillation |
| [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) | 6 | 1 | `Apache-2.0` | High script surface (6 scripts, 1 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 2383 | 0 | `MIT` | High script surface (2383 scripts, 0 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [github/awesome-copilot](https://github.com/github/awesome-copilot) | 116 | 9 | `MIT` | High script surface (116 scripts, 9 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [zarazhangrui/frontend-slides](https://github.com/zarazhangrui/frontend-slides) | 6 | 0 | `MIT` | Moderate script surface (6 scripts) — scripts excluded; text-only distillation |
| [openai/skills](https://github.com/openai/skills) | 47 | 0 | `NONE` | Moderate script surface (47 scripts) — scripts excluded; text-only distillation |
| [agentskills/agentskills](https://github.com/agentskills/agentskills) | 12 | 0 | `Apache-2.0` | Moderate script surface (12 scripts) — scripts excluded; text-only distillation |
| [muratcankoylan/Agent-Skills-for-Context-Engineering](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering) | 120 | 0 | `MIT` | High script surface (120 scripts, 0 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | 46 | 0 | `Apache-2.0` | Moderate script surface (46 scripts) — scripts excluded; text-only distillation |
| [openai/plugins](https://github.com/openai/plugins) | 433 | 1 | `NONE` | High script surface (433 scripts, 1 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [trailofbits/skills](https://github.com/trailofbits/skills) | 278 | 3 | `CC-BY-SA-4.0` | High script surface (278 scripts, 3 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [expo/skills](https://github.com/expo/skills) | 6 | 0 | `MIT` | Moderate script surface (6 scripts) — scripts excluded; text-only distillation |
| [cloudflare/skills](https://github.com/cloudflare/skills) | 6 | 0 | `Apache-2.0` | Moderate script surface (6 scripts) — scripts excluded; text-only distillation |
| [stripe/ai](https://github.com/stripe/ai) | 0 | 1 | `MIT` | High script surface (0 scripts, 1 hook files) — UACMS NEVER imports or executes upstream scripts; pure Markdown distillation only |
| [firebase/agent-skills](https://github.com/firebase/agent-skills) | 2 | 0 | `Apache-2.0` | Moderate script surface (2 scripts) — scripts excluded; text-only distillation |
| [mongodb/agent-skills](https://github.com/mongodb/agent-skills) | 11 | 0 | `Apache-2.0` | Moderate script surface (11 scripts) — scripts excluded; text-only distillation |

---

## 3. Authorized-Only Security Research Boundary

Skills covering security auditing, vulnerability reproduction, and static/binary analysis (informed by industry practices from `cloudflare/security-audit-skill` and `morluto/rea`) explicitly restrict usage to systems, repositories, and artifacts owned by the user or explicitly authorized for testing.
