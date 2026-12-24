# Web Frameworks & Frontend Engineering Reference

Load ONLY the framework section relevant to the current project.

---

## 1. React & Next.js (App Router)
- **Eliminate Async Waterfalls:** Start independent fetches simultaneously (`Promise.all`), pass promises across boundaries when streaming with `<Suspense>`, and avoid chaining `useEffect` fetches.
- **Server vs Client Boundaries:** Default to React Server Components for data loading, markdown/syntax parsing, and secret-adjacent logic; push `'use client'` strictly down to interactive leaf components. Minimize serialized props crossing the RSC boundary.
- **Bundle Discipline:** Avoid barrel-file imports (`import { X } from 'huge-lib'`) when tree-shaking fails; dynamically import (`next/dynamic` / `React.lazy`) heavy editors, charts, maps, and WebGL canvases.
- **Re-Render Hygiene:** Derive values inline during render; avoid copying props into state; keep effect dependencies narrow; use `useTransition` / `useDeferredValue` for non-urgent filter/search updates.
- **Caching & Mutations:** Validate every Server Action / Route Handler payload with Zod AND verify authenticated session/ownership inside every Server Action (they are public POST endpoints!). Revalidate explicitly (`revalidateTag` / `revalidatePath`).

## 2. Vue 3 & Nuxt 3/4
- Use `<script setup lang="ts">` with typed `defineProps<...>()`, `defineEmits<...>()`, and composables (`use*`) for reusable stateful logic.
- In Nuxt, use `useAsyncData` / `useFetch` with explicit keys and `pick`/`transform` to avoid over-serializing payloads into `__NUXT_DATA__`. Place sensitive logic in `server/api/` Nitro routes.
- Manage shared client state cleanly with Pinia stores; avoid mutating props directly.

## 3. Svelte 5 & SvelteKit
- Use Svelte 5 runes (`$state`, `$derived`, `$effect`, `$props`) — prefer `$derived` over `$effect` for computed values.
- Load data in `+page.server.ts` / `+layout.server.ts` and mutate via progressive-enhancement Form Actions (`+page.server.ts` `actions`) with server-side validation.

## 4. Angular (Modern Standalone)
- Prefer Standalone Components, Signals (`signal`, `computed`, `effect`), new control flow (`@if`, `@for` with mandatory `track`, `@defer` lazy blocks), and `OnPush` change detection by default.
- Use typed Reactive Forms and `HttpInterceptorFn` for auth/error handling.

## 5. Astro & Remix / React Router v7
- **Astro:** Ship zero JavaScript by default; hydrate interactive islands selectively (`client:visible`, `client:idle`, `client:only`). Use Content Collections with Zod schemas.
- **Remix / React Router v7:** Lean on nested route `loader` (parallel by route hierarchy) and `action` functions with standard Web `Request`/`Response` and progressive `<Form>` enhancements.

## 6. Tailwind CSS, shadcn/ui & Modern CSS
- Define semantic theme variables (`--background`, `--foreground`, `--primary`, `--muted`, `--border`, `--destructive`) in CSS so light/dark and brand themes swap cleanly without duplicating utility overrides.
- Compose accessible primitives (`Dialog`, `Popover`, `DropdownMenu`, `Tabs`, `Select`, `Combobox`) from Radix UI / Base UI / React Aria rather than reimplementing focus trapping and ARIA keyboard specs by hand.
- Use modern CSS natively: CSS Grid, Container Queries (`@container`), `:has()`, `clamp()` fluid typography, `dvh` mobile viewport units, and CSS View Transitions.

## 7. Core Web Vitals & PWA Checklist
- **LCP (< 2.5s):** Preload hero image (`fetchpriority="high"`), serve AVIF/WebP with responsive `srcset`, inline critical fonts with `font-display: swap`, avoid client-side render blocking.
- **INP (< 200ms):** Yield long main-thread tasks, virtualize large tables/lists, offload heavy parsing/filtering to Web Workers.
- **CLS (< 0.1):** Always set explicit `width`/`height` or `aspect-ratio` on images, videos, embeds, and skeletons; never inject banners above existing content after paint.
- **PWA:** Valid `manifest.webmanifest`, HTTPS, versioned Service Worker cache with clean update lifecycle and offline fallback page.
