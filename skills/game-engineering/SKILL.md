---
name: game-engineering
description: Use when developing 2D or 3D games across Unity, Unreal Engine, Godot, Phaser, Three.js, Babylon.js, Bevy, or Roblox Studio, covering game loops, physics, shaders, cameras, multiplayer, saves, game economy, mobile optimization, anti-cheat, or game testing.
license: MIT
metadata:
  module: game-engineering
  tier: optional-heavy
  version: "1.0.0"
  references: "references/technology-guides/game-engines.md"
---

# Game Engineering

## Core Principle
Decouple simulation from rendering with a deterministic fixed-timestep architecture, budget frame time (`16.6ms` at 60fps, `8.3ms` at 120fps) ruthlessly, build responsive game feel early, and never trust the client in multiplayer or competitive economies.

## Engine Routing (Load Only Your Engine's Guide Section)
- **Unity (C#):** Best for cross-platform 2D/3D mobile, indie/AA, URP/HDRP, strong store SDK ecosystem.
- **Unreal Engine (C++ / Blueprints):** High-fidelity 3D, Nanite/Lumen, GAS (Gameplay Ability System), AAA/PC/console.
- **Godot 4 (GDScript / C#):** Lightweight open-source 2D & stylized 3D, scene-tree composition, rapid iteration, zero royalties.
- **Phaser / HTML5 Canvas:** Instant-load 2D browser & embedded mini-games.
- **Three.js / Babylon.js:** 3D web games, WebGL/WebGPU interactive experiences.
- **Bevy (Rust):** Data-driven ECS architecture, high-performance systems programming.
- **Roblox Studio (Luau):** UGC multiplayer social platforms with server-authoritative RemoteEvents.

## Core Architecture Disciplines
1. **Game Loop & Physics:**
   - Run physics and gameplay simulation on a **fixed timestep** (`FixedUpdate` / `_physics_process` / accumulator loop) with frame-delta interpolation for smooth rendering.
   - Separate spatial collision layers/masks; avoid per-frame allocations (use object pooling for bullets, particles, enemies, and audio voices).
2. **3D Rendering, Cameras & Asset Pipelines:**
   - Budget draw calls, polygon counts, texture atlases/compression (ASTC/ETC2 on mobile, BC7 on desktop), LODs, occlusion/frustum culling, and baked lightmaps where dynamic shadows aren't needed.
   - Design responsive cameras (damped follow, look-ahead, collision avoidance, subtle screen shake scaled by accessibility settings).
3. **Multiplayer, Economy & Anti-Cheat:**
   - **Server-Authoritative Rule:** The server validates movement bounds, hit registration, currency grants, inventory trades, and leaderboard scores. Use client-side prediction + server reconciliation for responsive feel.
   - Versioned save schemas with checksums, atomic writes, cloud sync conflict resolution, and offline-first support for single-player modes.
4. **Mobile & Cross-Platform Optimization:**
   - Profile GPU/CPU/thermal throttling on mid-range target hardware early; minimize shader variants/overdraw; support safe areas, touch + gamepad + keyboard input remapping, and compliant IAP/ad mediation.
5. **Game Testing & Telemetry:**
   - Unit-test pure simulation/economy/save logic headless; run automated soak tests for memory leaks; track crash rates, frame-time percentiles (P95/P99), and funnel drop-offs.

## Deep Reference (Load On Demand)
Read the specific engine section in `references/technology-guides/game-engines.md`.
