---
name: mobile-engineering
description: Use when building Android (Kotlin, Java, Jetpack Compose, Room, WorkManager), iOS (Swift, SwiftUI, UIKit, Core Data), or cross-platform (Flutter, Dart, React Native, Expo, Ionic, Capacitor) mobile applications, push notifications, deep links, offline-first sync, IAP, or App Store / Play Store releases.
license: MIT
metadata:
  module: mobile-engineering
  tier: optional-heavy
  version: "1.0.0"
  references: "references/technology-guides/mobile-platforms.md"
---

# Mobile Engineering

## Core Principle
Design for flaky networks, constrained batteries, variable screen densities, strict OS lifecycle kills, and store review policies from day one — never treat a mobile app as a shrunk desktop web page.

## Platform Selection & Architecture
- **Native Android (Kotlin + Jetpack Compose):** MVVM/MVI unidirectional state, Coroutines + `StateFlow`, Room for local SQLite persistence, WorkManager for guaranteed background work, Navigation Compose, Hilt/Koin DI.
- **Native iOS (Swift + SwiftUI / UIKit):** Structured concurrency (`async/await`, `@MainActor`), `@Observable` state, SwiftData/Core Data persistence, Keychain for secrets, URLSession with background transfers.
- **Cross-Platform — React Native + Expo:** Expo Router file-based navigation, New Architecture (Fabric/TurboModules), React Query + MMKV/SQLite local cache, EAS Build / EAS Submit / EAS Update (OTA for JS-only fixes respecting native runtimeVersion compatibility).
- **Cross-Platform — Flutter & Dart:** Layered architecture (UI -> Logic/Riverpod or Bloc -> Data), `go_router` declarative deep-linkable routing, responsive `LayoutBuilder`, strict `dart analyze` + widget/integration tests.
- **Hybrid Web — Ionic / Capacitor:** Use when sharing a web codebase with thin native plugin bridges (camera, biometrics, push, haptics); avoid for 60/120fps custom gestures or heavy graphics.

## Production Mobile Essentials
1. **Offline-First & Lifecycle Safety:** Persist drafts and critical state locally; queue mutations with idempotency keys; handle process death, backgrounding, and network reconnection gracefully.
2. **Permissions & Privacy:** Request runtime permissions *just-in-time* with clear rationale; never store tokens in plaintext `SharedPreferences`/`UserDefaults`/`AsyncStorage` — use Android Keystore / iOS Keychain / `expo-secure-store`.
3. **Deep Links & Push Notifications:** Configure Universal Links (iOS AASA) & Android App Links (`assetlinks.json`), validate payload schemas, and route cold-start notifications deterministically.
4. **Performance & Accessibility:** Maintain 60/120fps scrolling (virtualized lists, image decoding/caching off main thread), minimize cold start time, support Dynamic Type / font scaling, TalkBack & VoiceOver semantics, and `48dp`/`44pt` touch targets.
5. **Monetization & Store Release Compliance:** Server-side receipt verification for IAP/subscriptions (StoreKit 2 / Google Play Billing), consent flows for ad SDKs, deterministic signing configs (never commit keystores/p12 files), privacy manifests, and staged rollouts.

## Deep Reference (Load On Demand)
Read `references/technology-guides/mobile-platforms.md` for platform-specific code patterns, Gradle/Xcode/EAS/Flutter checklists, and store submission requirements.
