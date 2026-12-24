---
name: testing-and-qa
description: Use when writing unit, integration, E2E, API, browser, visual regression, accessibility, load, stress, performance, security, mobile, or game tests using Vitest, Jest, Playwright, Cypress, Selenium, Appium, k6, Lighthouse, or TDD workflows.
license: MIT
metadata:
  module: testing-and-qa
  tier: core
  version: "1.0.0"
  references: "references/framework-guides/testing-and-qa-matrix.md"
---

# Testing & QA Engineering

## Core Principle
Tests exist to catch real regressions and prove behavior — never to mirror implementation internals or pad coverage numbers. Follow **RED -> GREEN -> REFACTOR** for business logic, bug fixes, and security controls.

## Practical Test Strategy (Testing Trophy)
1. **Static Analysis:** Strict TypeScript / compiler checks + linters eliminate entire classes of typos and contract mismatches instantly.
2. **Unit Tests (Vitest / Jest / pytest / Go test / JUnit / cargo test):** Pure domain logic, parsers, validators, routers, edge cases, state machines — fast (<50ms each), deterministic, zero network flakiness.
3. **Integration Tests:** Real database (ephemeral Postgres/SQLite/Testcontainers), real HTTP router/middleware, real filesystem temp sandboxes — verify boundaries, migrations, authz (401/403), and error envelopes.
4. **End-to-End & Browser QA (Playwright / Cypress / DevTools):** Cover critical revenue/auth/core journeys in real headless browsers across desktop & mobile viewports; assert visible accessible roles (`getByRole`, `getByLabel`) rather than brittle CSS classes.
5. **Specialized QA Layers:**
   - **Visual Regression & Accessibility:** Screenshot diffs on stabilized state + automated axe-core / WCAG checks + keyboard focus traversal.
   - **Load & Performance (k6 / Lighthouse):** Measure P95/P99 latency, error rate under load, memory stability, and Core Web Vitals (`LCP`, `INP`, `CLS`).
   - **Mobile & Game QA:** Widget/UI tests (Compose/XCTest/Flutter/Appium) and headless simulation/economy/save-integrity soak tests.

## Anti-Flakiness & Mocking Rules
- **No arbitrary `sleep`/`setTimeout`:** Wait on deterministic conditions, network responses, or DOM assertions.
- **Isolate Test State:** Every test creates its own temp directory, transaction rollback, or unique fixtures — tests must pass in parallel and in any order.
- **Mock Only at True External Boundaries:** Mock third-party payment/email/LLM APIs, never the core unit under test.
- **Test Failure Paths:** Always test invalid inputs, unauthorized callers, timeouts, duplicate retries, empty lists, and boundary values.

## Deep Reference (Load On Demand)
Read `references/framework-guides/testing-and-qa-matrix.md` for tool matrices, Playwright/Vitest/k6 recipes, and CI test pipeline optimization.
