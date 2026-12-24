---
name: accessibility
description: Use when building or auditing accessible web or mobile interfaces for WCAG 2.1/2.2 AA compliance, semantic HTML, ARIA attributes, keyboard navigation, focus management, color contrast, screen readers, reduced motion, or responsive tap targets.
license: MIT
metadata:
  module: accessibility
  tier: domain
  version: "1.0.0"
  references: "references/framework-guides/testing-and-qa-matrix.md"
---

# Accessibility Engineering (WCAG 2.1 / 2.2 AA)

## Core Principle
Accessibility is baseline engineering quality, not a post-launch patch. Native semantic HTML + proper keyboard/focus behavior + verified contrast solve 90% of accessibility defects automatically.

## The Five Non-Negotiable Rules
1. **Semantic HTML First (First Rule of ARIA):**
   - Use native `<button>`, `<a href>`, `<input>`, `<label>`, `<nav>`, `<main>`, `<header>`, `<footer>`, `<h1>`–`<h6>` (single `<h1>`, no skipped heading levels) before reaching for ARIA roles.
   - Never attach click handlers to clickable `<div>` or `<span>` elements without full keyboard/role/focus semantics — just use `<button>` or `<a>`.
2. **Complete Keyboard & Focus Engineering:**
   - Every interactive control must be reachable via `Tab` / `Shift+Tab`, activatable via `Enter`/`Space`, and visibly outlined with `:focus-visible` (never `outline: none` without a high-contrast replacement).
   - Provide a skip-to-content link, trap focus cleanly inside open modals/drawers, close overlays on `Escape`, and restore focus to the triggering element on close.
   - Respect `tabIndex` hygiene: only `0` (natural order) or `-1` (programmatic focus); never positive `tabIndex`.
3. **Color Contrast & Visual Independence:**
   - Minimum contrast: **4.5:1** for normal text, **3:1** for large text (`>=18pt` / `14pt` bold) and UI components/borders/icons.
   - Never convey status, errors, or chart series by color alone — pair with text labels, icons, or patterns.
4. **Forms, Live Regions & Screen Readers:**
   - Pair every input with a visible `<label for>` (placeholder is not a label).
   - Associate helper and error messages with `aria-describedby` + `aria-invalid="true"`, and announce async status changes via `aria-live="polite"` / `role="alert"`.
   - Meaningful `alt` text for informative images; `alt=""` and `aria-hidden="true"` for purely decorative icons/graphics.
5. **Responsive Reflow, Touch Targets & Motion:**
   - Zero horizontal scroll at `320px` width or `200%` text zoom; minimum touch/pointer target `44x44px` (`24x24px` WCAG 2.2 AA minimum with spacing, target `44x44px` for comfort).
   - Honor `@media (prefers-reduced-motion: reduce)` by disabling parallax, looping motion, and large spatial transforms.

## Verification Checklist
- Run automated axe-core / Lighthouse a11y checks (catches ~30–40% of issues).
- Manually test full keyboard-only traversal across every flow, zoom to `200%`, and verify dark/light mode contrast.
