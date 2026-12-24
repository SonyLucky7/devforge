---
name: visual-readability-qa
description: Use when building, auditing, or deploying any website, navbar, landing page, or web UI to run a full-site visual bug-hunter crawl across all tabs and viewports, catch text collisions, cell overflows, broken navbars, small/faint text, and deploy bugs, hand structured defect tickets back to the developing agent, and re-verify until zero defects remain.
license: MIT
metadata:
  module: visual-readability-qa
  tier: core
  version: "1.0.0"
  references: "skills/visual-readability-qa/references/visual-qa-gates.md"
---

# Visual Readability, Navbar Craft & Full-Site UI Bug-Hunter QA

Never trust raw CSS in an editor — and never inspect only the hero while ignoring inner tabs, cards, or mobile viewports. **Every website or UI must run through the Full-Site Visual Bug-Hunter → Dev-Agent Fix Loop until `0` defects remain across every section, tab, and viewport before shipping.**

---

## 1. Mandatory Bug-Hunter → Dev-Agent Fix Loop (Run During Development)
When building or modifying any web UI, execute this closed feedback loop **before** claiming done:
1. **Crawl Every Interactive State & 3 Viewports:** Open the built page at **Desktop (`1440×900`)**, **Laptop (`1024×768`)**, and **Mobile (`360×800`)**, and programmatically click through **every tab, accordion, drawer, modal, and expandable card**.
2. **Run All 7 Automated Geometry & Craft Detectors** (script in `references/visual-qa-gates.md`):
   - **Text Overflow & Sibling Collision:** Flag any non-scrolling box where `scrollWidth > clientWidth + 2`, any child exceeding its parent box edge, or any sibling cells overlapping (e.g., long unbreakable slash strings like `Android/iOS/Flutter/Expo` bleeding into an adjacent grid column).
   - **CSS Grid Blowout:** Flag bare `1fr` tracks missing `minmax(0, 1fr)` or `min-width: 0` + `overflow-wrap: anywhere`.
   - **Navbar Architecture:** Max `4–5` concise 1-word sans-serif links, `<= 72px` height, zero monospace nav clutter, zero 2-line wrap, working accessible mobile drawer (`>= 44×44px` button, `aria-expanded`, `Escape` closes).
   - **Typography Floors:** `>= 16px` body (`font-weight >= 400`), `>= 15px` nav/buttons (`min-height: 44px`, single-line CTAs), `>= 14px` code, **`>= 13px` (`>= 0.78rem`) absolute label floor** (`0` readable nodes `< 12.5px`).
   - **Optical Contrast:** Headings `>= 10:1`, body/nav `>= 7:1` (AAA), muted headers/captions `>= 5.5:1` (zero faint gray text).
   - **Viewport & Hero Balance:** Zero horizontal page scroll (`scrollWidth <= innerWidth`) at `360px` and `200%` zoom; no `40%+` empty horizontal desktop void in the hero; italic display headlines have `line-height >= 1.08`.
   - **Static Deploy & Cache Hygiene:** Cache-busted CSS/JS (`?v=N` or content hashes), zero config leaks (`wrangler.jsonc`, `.env`), no infinite-loop `_redirects`, active CSP/HSTS, zero personal emails/PII.
3. **Hand Structured Defect Tickets to the Developing Agent:** For every defect found, emit:
   `[Viewport] [Tab/State] [CSS Selector] -> [Defect Type & Overflow px] -> [Root Cause] -> [Required CSS/Markup Fix]`.
4. **Fix & Re-Crawl to Zero:** The developing agent patches **every** ticket (never silencing errors with `overflow: hidden` that clips readable text!), then re-runs the full-site crawl until **`totalDefects === 0`**.

---

## 2. Structural CSS Defenses (Prevent Collisions Permanently)
- **Always use `minmax(0, 1fr)`** (never bare `1fr`) in CSS Grid tracks holding text, tables, or `<pre>` code blocks.
- **Always add `min-width: 0; overflow-wrap: anywhere;`** on metric cells, stat tiles, cards, and flex children.
- **Never pack unbroken slash strings (`A/B/C/D`)** into narrow multi-column stat cells — keep metric captions short (`2–4` words) or insert spaces around separators, and drop 4-column strips to 2 columns at `<= 1120px`.
- **Never position bar value labels with fragile `left: calc(var(--w) + px)`** — use a 2-column CSS Grid (`minmax(0, 1fr) auto`) so labels never clip off narrow mobile screens.

---

## Deep Bug-Hunter Crawler & Handoff Protocol (Load On Demand)
Read `skills/visual-readability-qa/references/visual-qa-gates.md` for the ready-to-run full-site multi-tab DOM collision & readability crawler, dev-agent defect ticket template, and static-host deploy checklist.
