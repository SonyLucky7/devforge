---
name: frontend-engineering
description: Use when building or optimizing web frontends with HTML5, CSS3, JavaScript, TypeScript, React, Next.js, Vue, Nuxt, Angular, Svelte, SvelteKit, Astro, Remix, React Router, Tailwind CSS, shadcn/ui, state management, SSR/SSG, web animations, browser APIs, or PWAs.
license: MIT
metadata:
  module: frontend-engineering
  tier: domain
  version: "1.0.0"
  references: "references/technology-guides/web-frameworks.md"
---

# Frontend Engineering

## Core Principle
Ship fast, accessible, resilient, type-safe web interfaces that respect the browser platform: minimize client JavaScript, eliminate network waterfalls, own composable component primitives, and test real user flows.

## Architecture & Stack Discipline
1. **Rendering Strategy Selection:**
   - **Static / Islands (Astro, SSG):** Content, docs, marketing, high-SEO sites — zero unnecessary client JS.
   - **SSR + Streaming (Next.js App Router, Nuxt, SvelteKit, Remix/React Router):** Dynamic web apps, e-commerce, personalized dashboards.
   - **CSR SPA (React/Vite, Vue, Angular):** Heavy authenticated interactive workspaces, editors, canvas tools.
2. **Eliminate Waterfalls & Re-Render Waste:**
   - Fetch independent server/client data in parallel (`Promise.all`), never sequentially in nested effects.
   - Keep server secrets and heavy formatting on the server; pass minimal serialized props across RSC/SSR boundaries.
   - Derive computed values during render instead of syncing derived state via `useEffect` / watchers.
   - Lazy-load heavy non-critical chunks (charts, rich editors, 3D canvases, PDF viewers) with clean suspense/loading skeletons.
3. **Composable Component Systems (Tailwind + Accessible Primitives):**
   - Prefer owned, composable, unstyled accessible primitives (Radix UI / Base UI / React Aria / shadcn/ui patterns) styled via semantic CSS variables and Tailwind tokens rather than fighting opaque black-box widget overrides.
   - Validate forms at both client UX layer and server boundary using shared schemas (e.g., Zod).
4. **State Management Hierarchy:**
   - URL state (filters, tabs, pagination) -> Server cache (TanStack Query / SWR / framework loaders) -> Local component state -> Minimal global store (Zustand / Pinia / Signals) only for truly cross-tree client state.
5. **Browser APIs, Animations & PWAs:**
   - Animate GPU-composited properties (`transform`, `opacity`) and respect `prefers-reduced-motion`.
   - Use standard Web APIs (Fetch with `AbortController`, IntersectionObserver, ResizeObserver, View Transitions, Web Workers for CPU-heavy work).
   - For PWAs: manifest, versioned service-worker caching strategy (stale-while-revalidate / network-first), offline fallback, and cache invalidation on deploy.

## Deep Reference (Load On Demand)
For framework-specific patterns (React/Next.js, Vue/Nuxt, Angular, SvelteKit, Astro, Remix, Tailwind v4, Core Web Vitals optimization), read `references/technology-guides/web-frameworks.md`.
