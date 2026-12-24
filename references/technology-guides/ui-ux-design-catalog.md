# UI/UX Design Systems Catalog (18 Styles • 24 Palettes • 16 Font Pairings • 12 Anti-Slop Rules)

Self-contained UACMS curated design library (MIT licensed, zero external runtime dependencies). Load ONLY the section needed for your project's visual direction.

---

## 1. 18 Curated Visual Aesthetic Styles

| # | Style Name | Best For | Key Visual Signatures |
| :-: | :--- | :--- | :--- |
| 1 | **Obsidian Technical** | DevTools, CLIs, AI infrastructure | `#0B0D10` dark canvas, 1px `#1E2530` hairlines, singular emerald/cyan accent, monospace metrics |
| 2 | **Editorial Swiss Print** | Publishing, architecture, portfolios | Crisp light neutral ground, tight display tracking, asymmetric 12-col grid, hairline rules |
| 3 | **Cold Luxury Minimal** | Hardware, fintech, flagship SaaS | Silver-grey + chrome + deep charcoal, generous whitespace, subtle specular borders |
| 4 | **Forest Utility** | Outdoor, sustainability, serious B2B | Deep pine/spruce surface, clean bone neutral, restrained amber highlight |
| 5 | **Industrial Brutalist** | Data cockpits, telemetry, engineering tools | Sharp 0–4px corners, visible structural grid borders, extreme type contrast, tabular data |
| 6 | **Clean SaaS Linear** | Modern productivity, issue trackers, workspaces | Restrained neutral grays, ultra-crisp hierarchy, subtle elevation, fast 150ms micro-transitions |
| 7 | **Bento Modular** | Feature showcases, product launches | Asymmetric CSS Grid cells matching exact content count (zero empty placeholder tiles) |
| 8 | **Warm Studio Craft** | Design studios, creative agencies | Warm stone neutral, terracotta/slate contrast, tactile spacing, strong editorial photography |
| 9 | **Trust-First Civic** | Gov, healthcare, fintech compliance | High-contrast light mode (>=7:1 AAA target), zero gimmicks, clear form labels, large tap targets |
| 10 | **Monochrome + Single Pop** | Developer brands, modern consumer | Pure off-white / off-black base + one saturated brand accent strictly locked across all CTAs |
| 11 | **Kinetic Typographic** | Launch pages, creative portfolios | Oversized tight sans display headlines, scroll-linked motion, minimal chrome |
| 12 | **Architectural Docs** | API portals, SDK references | Sticky left navigation, 65ch prose measure, copyable code blocks, clear callout alerts |
| 13 | **Glass-Layer Spatial** | Media apps, creative canvases | Layered `backdrop-filter` glass panels with mandatory solid-fill fallback for `prefers-reduced-transparency` |
| 14 | **Soft Neutral Commerce** | E-commerce storefronts, DTC catalogs | Product-photography first, clean price alignment (`tabular-nums`), frictionless sticky cart/checkout |
| 15 | **Monolithic Dark Media** | Video, audio, gaming, 3D showcases | True dark viewport framing bright media assets, muted chrome, zero distracting borders |
| 16 | **High-Density Cockpit** | Analytics, observability, trading | Compact tabular grids, zero decorative cards, semantic status indicators paired with labels |
| 17 | **Crisp Mobile Native** | iOS/Android/PWA consumer apps | Safe-area aware, 44–48px touch targets, bottom sheet navigation, spring gesture feedback |
| 18 | **Editorial Infographic** | Executive reports, slide decks, diagrams | Self-contained HTML+SVG publication visuals, balanced annotations, clean figure legends |

---

## 2. 24 Calibrated Non-Neon Color Palettes (WCAG 2.2 AA Verified >= 4.5:1)

All 24 palettes strictly avoid AI purple/violet gradients and neon/fluorescent accents—built on calm neutrals with restrained matte architectural accents.

| # | Palette Name | Mode | Canvas | Surface | Text | Primary Accent | Border |
| :-: | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Swiss Paper Ink** | Light | `#FAFAFA` | `#FFFFFF` | `#111317` | `#1F3A5F` | `#E5E7EB` |
| 2 | **Forest Ledger** | Light | `#F7F9F8` | `#FFFFFF` | `#131F1A` | `#1E4D3B` | `#DCE4E0` |
| 3 | **Terracotta Paper** | Light | `#F8F7F5` | `#FFFFFF` | `#1E242B` | `#9A3B26` | `#E2E0DC` |
| 4 | **Nordic Stone** | Light | `#F5F6F8` | `#FFFFFF` | `#161C24` | `#334E68` | `#DDE1E7` |
| 5 | **Civic Trust Blue** | Light | `#FFFFFF` | `#F4F6F9` | `#0F172A` | `#1D4273` | `#CBD5E1` |
| 6 | **Olive Brick Paper** | Light | `#F7F7F2` | `#FFFFFF` | `#1C2119` | `#8C2D2D` | `#DFDFD4` |
| 7 | **Harbor Slate Light** | Light | `#F5F8F8` | `#FFFFFF` | `#122124` | `#1D565C` | `#D7E2E4` |
| 8 | **Sandstone Pine** | Light | `#F6F7F4` | `#FFFFFF` | `#16211A` | `#2B5738` | `#DCE1D8` |
| 9 | **Alabaster Ochre** | Light | `#FAF9F6` | `#FFFFFF` | `#1C1917` | `#8A5315` | `#E5E2DC` |
| 10 | **Pure Monochrome** | Light | `#FFFFFF` | `#F4F4F5` | `#09090B` | `#18181B` | `#E4E4E7` |
| 11 | **Warm Chalk Graphite** | Light | `#F8F8F7` | `#FFFFFF` | `#18181B` | `#3F4856` | `#E3E4E6` |
| 12 | **Architectural Linen** | Light | `#F6F5F2` | `#FFFFFF` | `#1A1D21` | `#4A5568` | `#E0DFDA` |
| 13 | **Matte Slate Ink** | Dark | `#121417` | `#1A1D22` | `#F3F4F6` | `#7C93B0` | `#2B303A` |
| 14 | **Graphite Sage** | Dark | `#131614` | `#1B1F1D` | `#F2F5F3` | `#7A9A86` | `#2C332F` |
| 15 | **Carbon Bronze** | Dark | `#141312` | `#1D1B19` | `#F5F3F0` | `#B58A52` | `#302C28` |
| 16 | **Charcoal Steel** | Dark | `#111316` | `#191C21` | `#F1F3F5` | `#8B9BB0` | `#292E37` |
| 17 | **Deep Pine Matte** | Dark | `#101613` | `#17201B` | `#EFF4F1` | `#739680` | `#26342C` |
| 18 | **Espresso Clay** | Dark | `#151211` | `#1E1A18` | `#F5F1EE` | `#B87358` | `#332B27` |
| 19 | **Midnight Slate** | Dark | `#101318` | `#171C24` | `#EFF2F7` | `#6E89AD` | `#262E3B` |
| 20 | **Basalt Ochre** | Dark | `#131312` | `#1C1B19` | `#F4F3EF` | `#B08B4F` | `#2E2C28` |
| 21 | **Ironwood Burgundy** | Dark | `#151213` | `#1E191B` | `#F5F1F2` | `#A96872` | `#32292C` |
| 22 | **Ash Harbor** | Dark | `#111516` | `#181E20` | `#EFF4F5` | `#6D9399` | `#273235` |
| 23 | **Obsidian Stone** | Dark | `#121213` | `#1B1B1D` | `#F4F4F5` | `#9CA3AF` | `#2D2D31` |
| 24 | **Matte Charcoal Ink** | Dark | `#141619` | `#1C1F24` | `#F3F4F6` | `#8296A8` | `#2D323B` |

---

## 3. 16 Curated Typography Pairings

| # | Display / Headings | Body Text | Code / Metrics | Best Use Case |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Geist** | Geist | Geist Mono | Modern developer tools, AI platforms, SaaS |
| 2 | **Satoshi** | Satoshi | JetBrains Mono | Product landing pages, startups, agencies |
| 3 | **Cabinet Grotesk** | Inter Tight | IBM Plex Mono | Bold tech brands, modular bento launches |
| 4 | **Plus Jakarta Sans** | Plus Jakarta Sans | Fira Code | Friendly modern web apps & consumer SaaS |
| 5 | **Space Grotesk** | Inter | JetBrains Mono | Engineering systems, architecture portals |
| 6 | **Outfit** | DM Sans | Source Code Pro | Clean geometric consumer & mobile apps |
| 7 | **Manrope** | Manrope | JetBrains Mono | Fintech, dashboards, high-clarity metrics |
| 8 | **PP Neue Montreal** | System Sans | SF Mono | Minimalist editorial tech & hardware |
| 9 | **Syne** | Work Sans | Space Mono | Creative studios, kinetic portfolios |
| 10 | **Bricolage Grotesque** | Onest | Geist Mono | Expressive indie products & tools |
| 11 | **IBM Plex Sans** | IBM Plex Sans | IBM Plex Mono | Enterprise analytics, docs, regulated B2B |
| 12 | **Source Sans 3** | Source Sans 3 | Source Code Pro | Public sector, accessibility-first services |
| 13 | **Newsreader** *(editorial only)* | Inter | JetBrains Mono | Long-form publications & engineering essays |
| 14 | **Playfair Display** *(editorial only)* | Source Sans 3 | IBM Plex Mono | Heritage brands & magazine storytelling |
| 15 | **General Sans** | General Sans | Cascadia Mono | Cross-platform desktop & Electron/Tauri apps |
| 16 | **System UI Stack** | System UI Stack | UI Monospace | Zero-latency static sites & instant Cloudflare Pages |

---

## 4. 12 Anti-AI-Slop Detector Rules (Mandatory Pre-Ship Audit)
1. **Zero AI colors & zero neon colors** — strictly ban purple/violet/indigo AI gradients, neon cyan/electric magenta/acid lime/phosphor green accents, glowing neon `box-shadow` halos, and dark neon mesh backgrounds unless an existing brand identity explicitly mandates them.
2. **One locked accent color per site** — never mix random teal/purple/blue/orange buttons on the same page.
3. **Hero fits cleanly inside `100dvh`** — headline max 2 lines, subtext concise, primary CTA visible without scrolling.
4. **Single-line desktop navigation** (`<= 72–80px` height) — never wrap nav items onto 2 lines.
5. **Single-line CTA button text** — primary buttons must never wrap labels onto 2 lines.
6. **Zero duplicate CTA intent** — pick one label per action (e.g., never mix "Get Started" + "Try Free" + "Sign Up" for the same destination).
7. **Exact Bento cell count** — zero empty placeholder grid tiles.
8. **All 8 interactive UI states implemented:** default, hover, focus-visible, active (`scale(0.98)`), disabled, loading skeleton, empty, inline error.
9. **WCAG 2.2 AA contrast locked** (`>= 4.5:1` body text, `>= 3:1` large text & UI controls; form inputs & placeholders clearly legible).
10. **Shape radius consistency** — stick to one radius scale across cards, inputs, and buttons.
11. **44×44px minimum touch targets** on mobile + zero horizontal overflow at `320px`/`360px` and `200%` zoom.
12. **Humanized microcopy** — ban hollow AI clichés ("Elevate", "Unleash", "Revolutionize", "Seamless synergy").

---

## 5. 10 Editorial Diagram & Interactive Slide Blueprints
1. System Architecture Topology (`flowchart` / HTML+SVG)
2. Request & Auth Sequence (`sequenceDiagram`)
3. Trust Boundary & Threat Model Map
4. Entity-Relationship Data Model (`erDiagram`)
5. UI / Order Lifecycle State Machine (`stateDiagram-v2`)
6. Before vs After Performance / Token Comparison Card
7. Multi-Phase Rollout & Migration Timeline
8. Decision Tree / Technology Selection Matrix
9. Interactive Self-Contained HTML Slide Deck (keyboard `←`/`→`, print CSS, 1 insight per slide)
10. Programmable Deterministic Motion Canvas (`requestAnimationFrame` timeline math + `prefers-reduced-motion`)
