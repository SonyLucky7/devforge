# Mobile Platforms Reference (Android, iOS, Flutter, React Native / Expo, Capacitor)

Load ONLY the platform section matching your target app.

---

## 1. Android (Kotlin & Jetpack Compose)
- **Architecture:** UDF (Unidirectional Data Flow) with `ViewModel` + `StateFlow<UiState>` + sealed `UiEvent`s; keep Composables stateless/hoisted and side effects inside `LaunchedEffect` / `DisposableEffect`.
- **Persistence & Background:** Room (SQLite with compile-time SQL verification + versioned `Migration`s), DataStore for preferences, EncryptedSharedPreferences / Android Keystore for tokens, WorkManager with `Constraints(NetworkType.CONNECTED)` for reliable background sync.
- **Performance & Release:** Baseline Profiles for cold start & Compose jank reduction, R8 minification/shrinking with verified ProGuard keep rules, Android App Bundle (`.aab`), Play App Signing, target current Play API level, and Play Integrity / server-side Play Billing verification.

## 2. iOS (Swift, SwiftUI & UIKit)
- **Architecture:** `@Observable` models with `@MainActor` UI state, Swift structured concurrency (`async`/`await`, `Task` cancellation on `.task` view lifecycle), NavigationStack with typed `NavigationPath` for deep links.
- **Persistence & Security:** SwiftData or Core Data (background `ModelActor` / `NSManagedObjectContext` for heavy writes), Keychain Services (`kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly`) for tokens, App Transport Security (HTTPS-only).
- **Release & Compliance:** `PrivacyInfo.xcprivacy` manifest declaring required-reason APIs, StoreKit 2 + server-side App Store Server API receipt validation, Universal Links (`apple-app-site-association`), TestFlight staged rollout, VoiceOver labels + Dynamic Type scaling.

## 3. React Native & Expo
- **Navigation & Architecture:** Expo Router (file-based typed routes + native deep linking out of the box), New Architecture enabled, `FlashList` / virtualized lists for long feeds, `expo-image` for memory-efficient disk/memory caching.
- **Data, Offline & Auth:** TanStack Query with persistent MMKV/SQLite cache + NetInfo online manager, `expo-secure-store` for credentials, OAuth via `expo-auth-session` (PKCE).
- **EAS Build, Update & SDK Upgrades:** Pin native `runtimeVersion` policy (`appVersion` or `fingerprint`) before using `eas update` OTA so JS bundles never crash mismatched native binaries; run `npx expo-doctor` before every SDK upgrade and release build.

## 4. Flutter & Dart
- **Layered Architecture:** `ui/` (Widgets + ViewModels) -> `domain/` (Entities/UseCases) -> `data/` (Repositories + Services); avoid god-widgets and business logic inside `build()`.
- **Routing, State & Layout:** `go_router` for URL/deep-link routing, Riverpod or Bloc for predictable state, `LayoutBuilder` + `MediaQuery` for responsive phone/tablet/foldable layouts without `RenderFlex` overflows.
- **Quality Gates:** `dart analyze` (0 errors/warnings), unit tests (`package:test`), widget tests (`WidgetTester`), integration tests (`integration_test`), and full Semantics/screen-reader accessibility audit.

## 5. Ionic / Capacitor
- Use Capacitor native plugins (`@capacitor/preferences`, `@capacitor/push-notifications`, `@capacitor/app`, biometric/secure storage plugins) wrapped behind platform-safe adapters with graceful web fallbacks.
- Lock down WebView navigation allowlists (`allowNavigation`), disable cleartext HTTP in production, and verify safe-area CSS insets (`env(safe-area-inset-*)`).
