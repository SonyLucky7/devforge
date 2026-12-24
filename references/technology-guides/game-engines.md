# Game Engines & Interactive 2D/3D Reference

Load ONLY the section matching your game's engine and genre.

---

## 1. Universal 2D & 3D Game Engineering Rules
- **Fixed-Timestep Simulation:** Accumulate frame `dt` (clamped e.g. `<= 0.1s` to prevent spiral-of-death), step physics/simulation at fixed `FIXED_DT` (`1/60` or `1/50`), and interpolate render transforms by `accumulator / FIXED_DT`.
- **Zero-Allocation Hot Paths:** Pool projectiles, VFX particles, enemies, audio sources, and temporary math vectors; avoid GC spikes on frame updates.
- **Game Feel ("Juice"):** Responsive input buffering, coyote time (platformers), hit-stop frames, anticipation/follow-through curves, tactile audio layers, and accessible toggles (screen shake / flash intensity).
- **Save Systems:** Versioned JSON/binary schema (`schemaVersion`), atomic write (`save.tmp` -> rename), integrity checksum, backup slot (`save.bak`), and deterministic migration functions.
- **Multiplayer & Anti-Cheat:** Never trust client-reported damage, currency, cooldowns, positions, or scores. Run authoritative validation on server; use client-side prediction + lag compensation + server reconciliation for snappy controls.

## 2. Unity (C# — 2D/3D & Mobile)
- Choose **URP** for mobile, stylized, and cross-platform 3D/2D; **HDRP** only for high-end PC/console.
- Decouple gameplay state using ScriptableObjects or pure C# services (testable with NUnit EditMode tests without loading scenes!).
- Optimize mobile: SRP Batcher, GPU Instancing, texture compression (ASTC), Addressables for streaming assets & memory control, baked lightmaps, avoid `Camera.main` / `GetComponent` / LINQ inside `Update()`.
- Test with Unity Profiler + Frame Debugger on real target mid-range devices (watch thermal throttling & GC.Alloc = 0B/frame).

## 3. Godot 4 (GDScript / C#)
- Compose entities via Scene Trees and **Signals** ("call down, signal up") to prevent rigid parent-path coupling (`get_node("../../...")` anti-pattern).
- Put physics and movement inside `_physics_process(delta)` using `CharacterBody2D`/`CharacterBody3D` + `move_and_slide()`; keep visual polish in `_process(delta)`.
- Use `Resource` subclasses for typed item/enemy/level data and Autoloads sparingly for truly global services (AudioManager, SaveManager, SceneLoader).
- Pick renderer deliberately: `Forward+` (desktop 3D), `Mobile` (modern Android/iOS), `Compatibility` (Web/HTML5 & older GPUs).

## 4. Unreal Engine 5 (C++ / Blueprints)
- Put core systems, heavy math loops, replication structs, and base classes in **C++**; expose clean `UPROPERTY`/`UFUNCTION` hooks to **Blueprints** for designers and rapid iteration.
- Use Enhanced Input System, Gameplay Ability System (GAS) for complex combat/status effects, Nanite/Lumen strictly within target GPU frame budgets, and Unreal Insights for CPU/GPU/network profiling.

## 5. Web Games (Phaser 3, Three.js, Babylon.js)
- **Phaser 3 (2D):** Structure into Scenes (`Boot`, `Preload`, `Gameplay`, `HUD`, `GameOver`), use sprite atlases, Arcade Physics for fast AABB/circle collisions or Matter.js for rigid bodies, pause audio/loop on `visibilitychange`.
- **Three.js / Babylon.js (3D Web):** Dispose geometries, materials, textures, and render targets explicitly to prevent WebGL memory leaks; use `InstancedMesh` for repeated props, Draco/Meshopt compressed `glTF/GLB` assets, KTX2/Basis textures, and cap `devicePixelRatio` (`Math.min(window.devicePixelRatio, 2)`).

## 6. Bevy (Rust) & Roblox Studio (Luau)
- **Bevy (ECS):** Model data as small `Component`s, global singletons as `Resource`s, decoupled communication as `Event`s, and order `System`s explicitly into deterministic `SystemSet`s (`FixedUpdate` vs `Update`).
- **Roblox Studio (Luau):** Strict client/server split (`ServerScriptService` vs `StarterPlayerScripts`), validate every `RemoteEvent`/`RemoteFunction` argument type, range, cooldown, and ownership server-side, and use `DataStoreService` with `UpdateAsync` + session locking to prevent item duplication exploits.

## 7. Supplementary 2D / Web / Cross-Platform Engines (Completing the 12-Engine Matrix)
- **PixiJS (2D WebGL/WebGPU):** Batch sprites with shared texture atlases, destroy unused textures/containers explicitly, and decouple simulation ticks from Pixi's render ticker.
- **Defold (Lua):** Communicate between collections via typed message passing (`msg.post`), pre-allocate factories for zero-GC spawning, and leverage tiny native HTML5/mobile bundle sizes.
- **Cocos Creator (TypeScript):** Pool instantiated prefabs, use component lifecycle hooks (`onLoad`/`start`/`onDestroy`) cleanly, and compress atlas assets per platform target.
- **GameMaker (GML):** Keep entity logic modular via structs and scripts rather than sprawling step events, separate collision masks from animated sprites, and target fixed room speeds.
