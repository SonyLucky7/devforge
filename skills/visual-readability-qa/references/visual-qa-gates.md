# Full-Site Visual Bug-Hunter Crawler & Pre-Deploy UI QA Gates (Load On Demand)

---

## 1. Closed QA → Developing Agent Fix Loop Protocol

When a QA agent (or the main agent in QA phase) finds UI defects on a page, **never say "looks minor" or ship with known layout glitches**. Emit this structured defect report back to the developing agent:

```text
DEFECT #<N>
- Viewport:   1024x768 (or 1440x900 / 360x800)
- State/Tab:  #domain-tabs -> "Mobile & Desktop Engineering"
- Selector:   .domain-metric-pill:nth-child(1) .domain-metric-lbl
- Issue:      Text overflow (+34px beyond cell right edge) colliding with sibling column 2
- Offending:  "Mobile Stacks (Android/iOS/Flutter/Expo)"
- Root Cause: Narrow 4-col track + unbroken slash string + missing min-width:0 / overflow-wrap
- Fix:        Add min-width:0 + overflow-wrap:anywhere, collapse to 2-col at <=1120px, shorten label
```

**Exit Rule:** The developing agent fixes ALL listed defects (never hiding cut-off text with `overflow: hidden`), reloads, and re-runs the crawler until **`totalDefects === 0`** across all tabs and all 3 viewports.

---

## 2. Full-Site Multi-Tab DOM Collision, Overflow, Navbar & Readability Crawler
Run in Playwright, Puppeteer, or Browser `evaluate()` at **`1440×900`**, **`1024×768`**, and **`360×800`**:

```js
(() => {
  const defects = [];

  function inspectVisibleDom(stateLabel) {
    // 1. Horizontal page overflow
    const pageOverflow = document.documentElement.scrollWidth - window.innerWidth;
    if (pageOverflow > 1) {
      defects.push({ state: stateLabel, type: 'page-overflow-x', px: pageOverflow, selector: 'html' });
    }

    // 2. Micro-text (< 12.5px)
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const txt = node.textContent?.trim();
      if (!txt) continue;
      const el = node.parentElement;
      if (!el || el.closest('[aria-hidden="true"], .sr-only, script, style')) continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const px = parseFloat(cs.fontSize);
      if (px < 12.5) {
        defects.push({ state: stateLabel, type: 'micro-text', px, selector: el.className || el.tagName, text: txt.slice(0, 45) });
      }
    }

    // 3. Text overflow inside non-scrolling boxes & grid cells
    const scrollAllow = 'pre, code, .table-scroll, .hero-cmd, .skill-cmd-row, .strip-text';
    document.querySelectorAll('section *, main *').forEach((el) => {
      if (el.matches(scrollAllow) || el.closest('[aria-hidden="true"], [hidden], pre, .table-scroll')) return;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.display === 'inline') return;
      if (cs.overflowX === 'auto' || cs.overflowX === 'scroll') return;
      const diff = Math.round(el.scrollWidth - el.clientWidth);
      if (el.clientWidth > 0 && diff > 3 && el.textContent?.trim()) {
        defects.push({
          state: stateLabel,
          type: 'box-text-overflow',
          px: diff,
          selector: `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}`,
          text: el.textContent.trim().slice(0, 50),
        });
      }
    });

    // 4. Sibling bounding-box collisions in grids & metric rows
    document.querySelectorAll('.domain-metrics-row, .router-summary-grid, .swatch-grid, .spec-matrix-grid, .font-pair-grid, .nav-links').forEach((container) => {
      if (getComputedStyle(container).display === 'none') return;
      const kids = [...container.children].filter((c) => getComputedStyle(c).display !== 'none');
      for (let i = 0; i < kids.length; i++) {
        const a = kids[i].getBoundingClientRect();
        for (let j = i + 1; j < kids.length; j++) {
          const b = kids[j].getBoundingClientRect();
          const overlapX = Math.min(a.right, b.right) - Math.max(a.left, b.left);
          const overlapY = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
          if (overlapX > 2 && overlapY > 2) {
            defects.push({
              state: stateLabel,
              type: 'sibling-collision',
              px: Math.round(overlapX),
              selector: container.className,
              text: `${kids[i].textContent?.trim().slice(0, 24)} <> ${kids[j].textContent?.trim().slice(0, 24)}`,
            });
          }
        }
      }
    });

    // 5. Desktop CTA / tab button line-wrap check
    if (window.innerWidth >= 1024) {
      document.querySelectorAll('.btn, header nav a').forEach((el) => {
        if (getComputedStyle(el).display === 'none') return;
        const rect = el.getBoundingClientRect();
        if (rect.height > 56) {
          defects.push({ state: stateLabel, type: 'button-wrap', px: Math.round(rect.height), selector: el.className, text: el.textContent?.trim() });
        }
      });
    }
  }

  // 6. Navbar Architecture Gate
  const header = document.querySelector('header');
  const headerHeight = header ? Math.round(header.getBoundingClientRect().height) : 0;
  const navLinks = [...document.querySelectorAll('header nav.nav-links a')];
  const visibleNav = navLinks.filter((a) => getComputedStyle(a).display !== 'none');
  if (headerHeight > 80) defects.push({ state: 'header', type: 'header-too-tall', px: headerHeight, selector: 'header' });
  if (navLinks.length > 6) defects.push({ state: 'header', type: 'navbar-too-many-links', px: navLinks.length, selector: 'header nav' });
  if (visibleNav.some((a) => /mono|consolas|menlo|courier/i.test(getComputedStyle(a).fontFamily))) {
    defects.push({ state: 'header', type: 'navbar-monospace-font', selector: 'header nav a' });
  }
  if (!document.querySelector('header button[aria-controls], header button[aria-expanded]')) {
    defects.push({ state: 'header', type: 'missing-mobile-menu-toggle', selector: 'header' });
  }

  // Crawl initial state + every tab panel
  inspectVisibleDom('initial');
  document.querySelectorAll('[role="tab"]').forEach((tab) => {
    tab.click();
    inspectVisibleDom(`tab:${tab.textContent?.trim().slice(0, 28)}`);
  });

  // Deduplicate defects by state+type+selector+text
  const seen = new Set();
  const unique = defects.filter((d) => {
    const key = `${d.type}|${d.selector}|${d.text || ''}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return {
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    headerHeight,
    navLinkCount: navLinks.length,
    totalDefects: unique.length,
    defects: unique.slice(0, 30),
  };
})()
```

---

## 3. Navigation Bar & Typography Reference Floors

| Element | Hard Pass Criteria | Banned Failure Mode |
| :--- | :--- | :--- |
| Top Nav Links | `4–5` single-word `--sans` links, `15px–16px`, `<= 72px` bar | `7–10` links, slashes, counts, raw monospace links |
| Mobile Nav | `>= 44×44px` Menu toggle + drawer (`aria-expanded`, `Escape`) | `.nav-links { display: none; }` with no menu button |
| Body / Controls | `>= 16px` body (weight `>= 400`), `>= 15px` buttons (`44px` tall) | Thin `300` gray body prose, 2-line wrapped buttons |
| Labels / Badges | `>= 13px` (`>= 0.78rem`), `>= 5.5:1` contrast | `9px–12px` micro-text or washed-out taupe gray |
| Grid Cells & Metrics | `minmax(0, 1fr)`, `min-width: 0`, `overflow-wrap: anywhere` | Bare `1fr` + unbroken slash strings bleeding across borders |

---

## 4. Pre-Deploy Static Hosting Checklist
- [ ] **0 defects** from the full-site multi-tab crawler across `1440×900`, `1024×768`, and `360×800`.
- [ ] **No config files in public output** (`wrangler.jsonc`, `.env`, internal manifests excluded).
- [ ] **Valid `_redirects` & `_headers`** (no catch-all loops like `/* /index.html 200`; CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` active).
- [ ] **Cache-busting updated** (`styles.css?v=N`, `app.js?v=N` or hashed bundles).
- [ ] **Zero PII / personal email addresses** anywhere in public output; live `HTTP 200` confirmed post-deploy.
