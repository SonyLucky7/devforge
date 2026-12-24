---
name: ui-ux-engineering
description: Use when establishing visual direction, design systems, design tokens, typography, color palettes, responsive layouts, micro-interactions, motion design, 2D/3D web interfaces, interactive HTML slides, editorial SVG diagrams, UX audits, or interface redesigns.
license: MIT
metadata:
  module: ui-ux-engineering
  tier: domain
  version: "1.0.0"
  references: "references/technology-guides/ui-ux-design-catalog.md, references/github-repositories/distilled-patterns.md"
---

# UI/UX Engineering (Anti-Generic Craft System)

## Core Principle
Reject generic "AI-template" interfaces (default Inter + purple gradient hero + identical 3-card grids + rainbow badges). Every interface must begin with an intentional **aesthetic direction, typographic voice, semantic token system, and verified visual hierarchy**.

## Design Direction & Token Architecture
1. **Define Visual Direction Before Writing CSS:**
   - Pick an intentional tone tailored to the product domain (e.g., editorial Swiss print, crisp technical utility, warm tactile studio, high-contrast industrial, refined luxury minimal).
   - Establish a **three-layer design token system** in CSS custom properties:
     - **Primitive tokens:** Raw palette ramps, font families, spacing steps (4px/8px grid), radii, shadows, motion easings.
     - **Semantic tokens:** `--surface-canvas`, `--surface-elevated`, `--text-primary`, `--text-muted`, `--border-subtle`, `--accent-primary`, `--status-danger`.
     - **Component tokens:** Button heights, card padding, input focus rings.
2. **Typography & Visual Hierarchy:**
   - Pair an expressive display/heading typeface with a legible body typeface (and monospace for metrics/code) — establish clear scale ratios, tight display tracking (`-0.02em` to `-0.04em`), comfortable body measure (`60–75ch`), and `tabular-nums` for aligned data/prices.
   - Use whitespace, weight contrast, and alignment to create clear focal points instead of wrapping every element in heavy borders or drop shadows.
3. **Color Calibration, Zero AI Colors & Zero Neon Colors (Mandatory):**
   - **Strictly banned by default:** AI purple/violet/indigo gradients, neon cyan/electric magenta/acid lime/phosphor green accents, glowing neon `box-shadow` halos, dark neon mesh backgrounds, and oversaturated rainbow badges.
   - Use 1 calm neutral surface family (paper white, alabaster, warm stone, matte charcoal, slate), **1 restrained, matte, low-saturation architectural accent** (e.g., deep slate navy `#1F3A5F`, muted forest `#1E4D3B`, graphite ink `#18181B`, muted terracotta `#9A3B26`), and explicit semantic status colors.
   - Enforce WCAG 2.2 AA contrast ratios (>= 4.5:1 normal text, >= 3:1 large text & UI controls) across both light and dark themes.

## Layouts, Motion, 2D/3D & Visual Artifacts
- **Responsive Mobile-First Grids:** Design fluid breakpoints (`360px`, `768px`, `1024px`, `1440px`), asymmetric editorial layouts or disciplined bento grids where appropriate, and zero horizontal overflow.
- **Purposeful Motion & Micro-Interactions:** Choreograph meaningful state transitions (150–300ms ease-out for controls, spring/FLIP physics for layout shifts, GPU-only `transform`/`opacity`), always respecting `prefers-reduced-motion`.
- **2D/3D & Rich Web Visuals:** Use CSS 3D/Canvas/Three.js sparingly with strict FPS and bundle budgets; for animated HTML presentations/slide decks or programmable HTML-to-video motion compositions, keep self-contained deterministic timing and crisp typography.
- **Editorial Diagrams:** When illustrating flows or systems visually, generate clean semantic HTML+SVG diagrams with clear typography, balanced alignment, and accessible contrast.

## UX Audit & Anti-AI-Slop Checklist
Before shipping or redesigning any interface, inspect rendered output (browser/screenshot check when available) and eliminate:
- [ ] Generic cliché copy ("Elevate your workflow", "Unleash the power of AI") -> replace with concrete, human language.
- [ ] Missing interaction states (hover, focus-visible, active, disabled, loading skeleton, empty, error).
- [ ] Cramped spacing, misaligned baselines, inconsistent border radii, or orphaned lines.
- [ ] Touch targets smaller than `44x44px` on mobile or broken keyboard focus rings.
