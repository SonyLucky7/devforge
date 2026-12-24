# Testing, QA & Verification Matrix Reference

---

## 1. Framework & Tool Selection Matrix

| Test Layer | Recommended Tools | Execution Speed | Primary Purpose |
| :--- | :--- | :---: | :--- |
| **Unit (TS/JS)** | Vitest, Jest, `node:test` | < 10ms / test | Pure domain logic, parsers, validators, routers, edge cases |
| **Unit (Other)** | `pytest` (Python), `go test` (Go), JUnit 5 (Java), `cargo test` (Rust), `package:test` (Dart) | < 20ms / test | Language-native logic & contract verification |
| **API / Integration** | Vitest/Supertest, Testcontainers, httpx/FastAPI TestClient | 50–500ms | Real HTTP middleware, authz (401/403), real DB queries & migrations |
| **Browser / E2E** | Playwright, Cypress, Chrome DevTools MCP | 1–10s | Critical user flows, real DOM, cross-browser, responsive viewports |
| **Visual Regression** | Playwright `toHaveScreenshot()`, Chromatic, Percy | 2–10s | Catch unintended CSS, layout, typography, and theme regressions |
| **Accessibility** | `@axe-core/playwright`, Lighthouse, manual keyboard/SR pass | 1–5s | WCAG 2.1/2.2 AA semantics, contrast, ARIA, keyboard focus |
| **Load & Stress** | k6, Artillery, Locust | 1–15 min | P95/P99 latency, throughput ceiling, connection pool & memory leaks |
| **Mobile QA** | Jetpack Compose UI Test, XCTest/XCUITest, Flutter `WidgetTester`, Maestro, Appium | 2–30s | Gestures, deep links, offline recovery, device orientation |
| **Game QA** | Headless unit/simulation tests, Unity EditMode/PlayMode, Godot GUT, soak bots | Varies | Physics determinism, economy invariants, save/load parity, leak detection |

## 2. Playwright High-Reliability E2E Standards
- Query strictly by user-visible accessible semantics: `page.getByRole('button', { name: 'Checkout' })`, `page.getByLabel('Email')` — never brittle Tailwind class selectors or deep XPath.
- Rely on Playwright's built-in auto-waiting assertions (`await expect(locator).toBeVisible()`); never insert `page.waitForTimeout(...)`.
- Isolate browser storage/cookies per test via fresh `BrowserContext`; authenticate via fast API/storageState fixtures for non-login suites.
- Capture traces (`trace: 'on-first-retry'`), screenshots, and console errors on failure so CI failures diagnose in seconds.

## 3. k6 Load-Testing Blueprint
- Define explicit pass/fail **thresholds** aligned to SLOs:
  - `http_req_failed: ['rate<0.01']`
  - `http_req_duration: ['p(95)<300', 'p(99)<800']`
- Run four distinct profiles: **Smoke** (1–5 VUs), **Load** (expected peak traffic), **Stress** (ramp past breaking point to verify graceful degradation), and **Soak** (sustained steady traffic for 30–60+ min to catch memory/FD leaks).

## 4. Test Data & CI Optimization
- Generate unique IDs/emails per test (`crypto.randomUUID()`) and clean up temp dirs in `afterEach`/`finally`.
- Run fast static checks + unit tests first in CI; shard slow Playwright suites across parallel CI runners so PR feedback stays under 5–8 minutes.
