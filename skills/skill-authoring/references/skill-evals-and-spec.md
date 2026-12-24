# Skill Authoring Spec & Triggering Evals Reference (Load On Demand)

---

## 1. Progressive Disclosure Size Budget Targets

| Layer | File | Target Token Budget | Loaded When |
| :--- | :--- | :---: | :--- |
| L0 | Frontmatter (`name` + `description`) | `50–100 tok` | Session catalog discovery |
| L1 | Root Router `SKILL.md` | `<= 2,200 tok` | Master skill invoked |
| L2 | Domain `skills/<id>/SKILL.md` | `650–1,400 tok` | Routed for active task (max 4 concurrent) |
| L3 | `references/<guide>.md` | Load relevant section only | Specific stack/protocol/QA detail needed |

---

## 2. Trigger Evaluation Matrix Template

```json
{
  "skillId": "browser-testing",
  "positivePrompts": [
    "Write Playwright E2E tests for the checkout flow",
    "Verify the login page in a real browser and capture console errors",
    "Fix flaky waitForTimeout calls in our Cypress suite"
  ],
  "negativePrompts": [
    "Optimize a slow PostgreSQL join query",
    "Configure Terraform remote state on AWS",
    "Write a unit test for a pure tax calculation function"
  ],
  "expectedChecks": [
    "Uses accessible role/label locators over brittle CSS/XPath",
    "Replaces arbitrary sleep/waitForTimeout with deterministic assertions",
    "Captures console/pageerror/failed network diagnostics"
  ]
}
```

---

## 3. Skill Release Pre-Flight Checklist
- [ ] Frontmatter passes strict Zod/schema validation (`name` matches directory, `description` starts with `Use when`).
- [ ] Token count within L1/L2 caps (`npm run validate:skills`).
- [ ] Zero executable scripts, zero prompt-injection patterns, zero secrets (`npm run audit:security`).
- [ ] Added to `skills/catalog.json`, `SKILL.md`, router rules, unit/routing tests, docs, and SHA-256 `checksums.json`.
