---
name: editorial-web-craft
description: Use when building creative, distinctive, non-AI-looking developer tools, product launches, documentation portals, or editorial websites without 3D graphics, without neon colors, and without generic SaaS card templates.
license: MIT
metadata:
  module: editorial-web-craft
  tier: domain
  version: "1.0.0"
  references: "skills/editorial-web-craft/references/creative-patterns.md"
---

# Editorial Web Craft (Creative Zero-3D, Zero-Neon Interfaces)

Real creativity on the web comes from **structural clarity, typographic invention, honest interactive proofs, and monochrome restraint** — not WebGL 3D gimmicks, purple gradients, or neon glows.

---

## 1. Core Aesthetic Philosophy
- **Zero 3D Bloat:** Never add Three.js spinning globes, floating 3D cards, or GPU-draining shaders to explain a developer tool or product.
- **Zero Neon & Zero AI Colors:** Build on pure monochrome ink-on-paper (warm paper `#F7F5F0` + deep charcoal `#141311` + hairline borders `#DFDCD4`, or matte dark charcoal `#141311` + warm stone ink `#EFECE6`) with at most one muted ink-grade tone. No neon greens/cyans, no violet gradients, no glowing box-shadows.
- **Zero Generic SaaS Wallpapers:** Replace centered hero + 3 equal icon-cards + fake testimonials with an **editorial broadsheet layout** anchored by real numbers, real code, and interactive proof.

---

## 2. Six Creative Editorial Patterns (High Impact, Zero Gimmicks)
1. **Numbered Two-Column Section Rail (`180px rail | editorial column`):**
   - Place a crisp monospace section index (`01 Proof`, `02 Architecture`, `03 Before / After`, `04 Capabilities`, `05 Install`) on the left rail separated by clean 1px horizontal rules (`border-top: 1px solid var(--line)`).
2. **Typographic Code-Strip Data Bars:**
   - Render quantitative comparisons (token savings, code reduction, install time, zero scripts) as dense strips of real monospace text/code clipped to exact percentages (`clip-path: inset(...)`) instead of generic chart widgets.
3. **Interactive Before / After Proof Panels:**
   - Let visitors switch between concrete side-by-side comparisons (e.g., *Raw AI output* vs *Guided output*) showing real code, real color restraint, and real security fixes.
4. **Interactive Escalation Ladders:**
   - Present workflows or decision loops as crisp numbered horizontal rungs users can inspect rather than bloated multi-row flowcharts.
5. **Live In-Browser Playgrounds & Command Builders:**
   - Replace marketing claims with working tools directly on the page (live task router, interactive command generator, real searchable spec explorer) running cleanly in vanilla JS with zero heavy bundles.
6. **Honest Copy & Typographic Rhythm:**
   - Short, punchy two-line headlines with same-family italic emphasis (*"Same agent. Same tasks. / Less of everything."*), paired with `tabular-nums` monospace metrics and copy-on-click commands.

---

## 3. Performance & Craft Constraints
- **Zero layout shift (`CLS = 0`)** and instant load (target `< 40 KB` CSS+JS total, zero render-blocking external font scripts).
- **Strict WCAG 2.2 AA contrast** (`>= 4.5:1` body text, `>= 3:1` UI controls) and full keyboard navigation across tabs, ladders, and command builders.
- Pair with `skills/human-craft/SKILL.md` to eliminate all 52 visual, prose, and code AI tells.

## Deep Pattern Guide (Load On Demand)
Read `skills/editorial-web-craft/references/creative-patterns.md` for CSS grid templates, code-strip bar mechanics, and monochrome ink scales.
