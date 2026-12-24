---
name: human-craft
description: Use when building any user-facing UI, landing page, copy, documentation, code, or pull request to detect and eliminate visual, writing, code, and layout AI tells so the finished work reads and feels genuinely human-engineered.
license: MIT
metadata:
  module: human-craft
  tier: core
  version: "1.0.0"
  references: "skills/human-craft/references/ai-tells-field-guide.md"
---

# Human Craft — Zero AI Tells

Humans spot AI-generated websites, prose, and code in seconds because language models converge on the statistical average of internet templates. **This skill blocks those defaults across UI design, copywriting, code, and documentation.**

---

## 1. Visual & UI Rules (Eliminate the "AI Website Look")
- **Zero AI Colors & Zero Neon:** Never use default purple/violet/indigo gradients, glowing radial orbs, neon cyan/acid lime/phosphor green borders, or faint dark cyber-grid backgrounds. Use calm matte neutrals (paper white, stone, charcoal, slate) with **one restrained, low-saturation accent** locked across the entire page.
- **No Template Layout Clichés:** Break out of uniform 3-card icon-in-circle rows and repetitive bento mosaics. Match layout rhythm to actual content, leave zero empty grid cells, and drop repetitive ALL-CAPS "kicker/eyebrow" labels above every section.
- **Honest Typography:** Never swap one random word inside a sans headline to an italic serif for fake "editorial flair". Use italic or weight contrast inside the same typeface family.
- **Purposeful Motion Only:** Remove unmotivated floating, pulsing, or scroll-fade animations on static text. Use crisp 140ms state transitions only on interactive controls and honor `prefers-reduced-motion`.
- **Real Content Only:** Never invent fake testimonials (`Sarah Chen`, `Marcus Vance`, `Acme Corp`), made-up star ratings (`4.9/5 from 10k+ users`), or sparkle/rocket icons (`✨`, `🚀`) in headings.

---

## 2. Copywriting & Prose Rules (Eliminate "AI Writing")
- **Ban AI Vocabulary:** Strip `delve`, `tapestry`, `elevate`, `unleash`, `revolutionize`, `seamless`, `robust`, `cutting-edge`, `game-changer`, `pivotal`, `underscore`, `testament`, `foster`, `landscape`, `intricate`, `realm`, `embark`, `holistic`, `synergy`, `streamline`, `empower`, and `unlock your potential`.
- **Ban Robotic Sentence Shapes:**
  - No negative parallelisms (*"It's not just X; it's Y"*).
  - Break the compulsive Rule of Three (do not stack 3 adjectives or 3 impacts in every paragraph).
  - Do not use em-dashes (`—`) as a dramatic crutch in every second sentence; use periods, commas, and colons naturally.
  - Delete dangling `-ing` filler clauses (*"...highlighting the need for..."*) and hollow wrap-ups (*"In conclusion," "Ultimately,"*).
- **Pass the Competitor Swap Test:** If you can replace the product name with a competitor's name and the headline still fits, delete it and write concrete facts, commands, constraints, and measured numbers.

---

## 3. Code & Architecture Rules (Eliminate "AI Code")
- **No Narrating Comments:** Delete comments that restate the next line (`// Increment counter by 1`). Comment only non-obvious invariants or *why* a workaround exists.
- **No Premature Factories:** Write direct, idiomatic code matching existing repository style. Never wrap 20 lines of logic in `AbstractStrategyFactoryManager`.
- **No Silent Error Swallowing:** Never wrap code in broad `try/catch` blocks that hide bugs or return fake placeholder objects.
- **Verify Every API:** Never invent library options or methods. Check installed manifests, types, and docs first.
- **Clean Identifiers & Logs:** Remove leftover `console.log("Successfully...")` lines, `foo`/`bar` placeholders, and dead imports.

---

## 4. Pre-Ship Anti-AI-Detection Audit (Run Before Finishing)
- [ ] Zero purple/violet gradients, zero neon glows, zero dark cyber-mesh backdrops.
- [ ] Zero banned AI buzzwords, zero *"not just X, it's Y"* phrasing, zero emoji headers.
- [ ] Every headline passes the Competitor Swap Test with concrete product specifics.
- [ ] Zero obvious narrating comments, zero speculative wrappers, zero fake testimonials/names.
- [ ] Layout, spacing, contrast (WCAG 2.2 AA), and typography look authored by a senior human craftsperson.

## Deep Field Guide (Load On Demand)
For all **52 documented AI tells** with concrete Before → After fixes across UI, prose, code, and docs, read `skills/human-craft/references/ai-tells-field-guide.md`.
