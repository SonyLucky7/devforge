---
name: browser-testing
description: Use when automating browsers, writing Playwright or Cypress end-to-end webapp tests, inspecting live DOM, network requests, console errors, cookies, hydration failures, or running automated visual and accessibility QA checks in real browsers.
license: MIT
metadata:
  module: browser-testing
  tier: core
  version: "1.0.0"
  references: "references/framework-guides/testing-and-qa-matrix.md"
---

# Browser Automation & Webapp Testing

Unit tests prove logic in isolation; real browser tests prove that users can actually load, click, submit, and navigate the shipped application. **Test real user flows with accessible locators, deterministic waits, and zero-console-error assertions.**

---

## 1. Locator & Waiting Discipline (Zero Flaky Suites)
- **Accessible Locators First:** Always prefer `getByRole()`, `getByLabel()`, `getByPlaceholder()`, and `getByText()` over fragile CSS class chains or XPath. Fall back to explicit `data-testid` only when no accessible role applies.
- **Ban Arbitrary Sleeps:** Never use `page.waitForTimeout(3000)` or `sleep()`. Wait on real observable signals: web-first assertions (`await expect(locator).toBeVisible()`), URL changes, or specific API response promises (`Promise.all([page.waitForResponse(...), button.click()])`).
- **Isolated Browser Contexts:** Give every test its own clean `BrowserContext`, seeded test user/data, and fresh storage/cookies so parallel workers never collide.

---

## 2. Mandatory Runtime Error Traps
Attach listeners on every critical E2E journey so silent runtime failures break the build:
- **Zero Uncaught Exceptions:** Fail on `page.on('pageerror', ...)`.
- **Zero Unexpected Console Errors:** Fail on `console.error` (including React hydration mismatches and CSP violations).
- **Zero Failed Critical Network Requests:** Inspect HTTP `4xx`/`5xx` responses on app APIs and static assets (`.css`, `.js`, fonts, favicons).

---

## 3. High-Value Browser QA Flows
1. **Authentication & Protected Routes:** Sign in via UI or authenticated storage state, verify protected routes redirect unauthenticated users (`401`/`302`), and test cross-user isolation.
2. **Forms & Edge States:** Submit empty, malformed, boundary, and valid payloads; verify inline error announcements, disabled pending states (preventing double-submits), and persisted results after full page reload.
3. **Multi-Viewport & Keyboard Verification:** Test across `1440×900`, `1024×768`, and `360×800`; verify Tab/Enter/Escape flows, modal focus trapping, zero horizontal overflow, and `axe-core` WCAG 2.2 AA scans.
4. **Live DevTools Debugging:** When diagnosing failing pages, inspect real computed styles, network waterfalls, cookie flags (`HttpOnly`, `Secure`, `SameSite`), LCP element timing, and heap snapshots rather than guessing.

---

## 4. Artifact & CI Evidence
- Configure `trace: 'on-first-retry'`, `screenshot: 'only-on-failure'`, and HTML/JUnit reports in CI so failures are diagnosable without blind reruns.
- Never solve, bypass, or automate around CAPTCHAs or anti-bot gates — use documented staging bypass tokens or test environments only.
