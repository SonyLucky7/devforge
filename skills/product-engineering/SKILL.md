---
name: product-engineering
description: Use when defining product scope, user journeys, MVP boundaries, feature prioritization, onboarding flows, conversion or growth surfaces, KPIs, or aligning technical trade-offs with business outcomes.
license: MIT
metadata:
  module: product-engineering
  tier: core
  version: "1.0.0"
---

# Product Engineering

## Core Principle
Build the smallest verifiable vertical slice that solves a real user problem, instruments actual outcomes, and leaves clean seams for iteration — never build speculative features without a user journey and measurable signal.

## Product Discovery & Scoping Workflow
1. **Problem Statement:** State who the user is, what painful job they are trying to complete today, why existing options fail, and what measurable success looks like.
2. **User Journey Mapping:** Trace the critical path end-to-end: Entry/Landing -> First-Run Onboarding -> Core Value Action -> Error/Recovery -> Retention/Return.
3. **Scope Slicing (Now / Next / Never):**
   - **Now (MVP):** Minimum path that delivers end-to-end value safely (including auth, validation, error states, and observability).
   - **Next (v1.1):** High-leverage optimizations, secondary roles, analytics depth.
   - **Explicit Non-Goals:** Document what is deliberately excluded so implementation stays focused.
4. **External Signal & Market Research:** When evaluating competitors, libraries, or user feedback across GitHub, docs, or forums, synthesize concrete user pain points and verifiable technical gaps rather than repeating marketing slogans.

## Product-Led & Growth Engineering
- **Value Clarity Above the Fold:** Every landing or onboarding surface must communicate *what it does*, *who it is for*, and *one primary action* within 5 seconds.
- **Frictionless Activation:** Eliminate premature signup walls where safe; provide sensible defaults, realistic empty states with one-click starter actions, and clear inline feedback.
- **Conversion & SEO Hygiene:** Semantic HTML headings, clean canonical URLs, structured metadata (Open Graph, JSON-LD where appropriate), fast Core Web Vitals, and honest, human-sounding copy (eliminate generic AI hype clichés).
- **Instrumentation:** Define 3–5 actionable product events (e.g., `signup_completed`, `core_action_succeeded`, `checkout_completed`, `error_encountered`) with strict PII redaction.

## Common Mistakes & Safeguards
- **Feature bloat before core loop works:** Ship and verify one working vertical slice first.
- **Missing empty/error/edge states:** Design empty, loading, partial-failure, and permission-denied states as first-class product journeys.
- **Unmeasurable "improvements":** Tie every UX or product change to an observable acceptance criterion or metric.
