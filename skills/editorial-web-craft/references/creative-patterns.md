# Editorial Web Craft — Creative Zero-3D, Zero-Neon Pattern Blueprints

---

## 1. Monochrome Paper-and-Ink Token Scale (Zero Neon, Zero AI Gradients)

### Warm Editorial Paper (Light)
- Canvas: `#F7F5F0`
- Elevated Surface: `#FFFFFF`
- Secondary Band: `#EFECE5`
- Primary Ink: `#141311`
- Secondary Ink: `#57534C`
- Muted Ink: `#78736A`
- Structural Hairline: `#DFDCD4`
- Strong Rule: `#C7C2B7`

### Matte Charcoal Paper (Dark Alternative)
- Canvas: `#131210`
- Elevated Surface: `#1B1917`
- Primary Ink: `#EFECE6`
- Secondary Ink: `#A6A096`
- Structural Hairline: `#2C2925`

---

## 2. Two-Column Numbered Editorial Rail Pattern
```css
.editorial-section {
  border-top: 1px solid var(--line);
  padding-block: 72px;
}
.editorial-grid {
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  gap: 36px;
  align-items: start;
}
.section-rail {
  font-family: var(--mono);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  position: sticky;
  top: 88px;
}
```
Collapse cleanly to `1fr` below `900px` with the rail sitting neatly above the heading.

---

## 3. Typographic Code-Strip Comparison Bars (Zero Chart Libraries)
Instead of colorful bar charts, fill each bar track with clipped real monospace text:
- Baseline bar (e.g., `100%` monolith tokens): pale ink (`#C8C3B9`) clipped to `100%`.
- Improved bar (e.g., `11%` progressive disclosure): deep bold ink (`#141311`) clipped to `11%`, paired with a crisp right-aligned tabular metric (`4,400 tokens • 89% saved`).
- Works identically on print, dark/light modes, screen readers (via `aria-label` on the row), and mobile with zero external dependencies.

---

## 4. Before / After Interactive Proof Anatomy
1. **Top segmented switcher:** 3–4 real engineering scenarios (UI, Architecture, Security, Context Cost).
2. **Two hairline-separated columns:**
   - Left (`Without Discipline` — muted ink, subtle strikethrough or dim border): shows the exact bloated/broken output an unguided AI generates.
   - Right (`With Structured Craft` — crisp dark ink, solid border): shows the concise, verified, human-grade result.
3. **Bottom delta strip:** 1-line quantified proof (e.g., `0 neon glows • 39 lines vs 142 lines • 100% WCAG AA`).

---

## 5. Typographic Restraint Rules
- Keep headlines crisp (2 lines max) and emphasize the turnaround clause with **same-family italic** — never mix a random display serif into a sans headline.
- Use `font-variant-numeric: tabular-nums` on every metric, token count, and comparison table.
- Prefer `border-top` / `border-bottom` structural hairlines over nested rounded shadow cards.
