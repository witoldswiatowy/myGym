# ADR 0001: Platforma Expo i routing oparty o pliki (Expo Router)

- **Status:** Zaakceptowany
- **Data:** 2026-06-30
- **Decydenci:** zespół myGym

## Kontekst

myGym to mobilna aplikacja do śledzenia treningu siłowego, która ma docelowo
działać na iOS i Androidzie (a pomocniczo również w przeglądarce). Zespół jest
mały, a priorytetem jest **szybki start** i jak najmniej konfiguracji natywnej
(Xcode/Gradle). Potrzebny jest też przewidywalny, czytelny model nawigacji.

## Decyzja

Budujemy aplikację na **Expo i React Native** i korzystamy z **Expo Router**
(routing oparty o strukturę plików w katalogu [`app/`](../../app)). Punktem
wyjścia były Expo SDK 54, React Native 0.81 i React 19. Bieżące wersje zależności
sprawdzamy w [`package.json`](../../package.json).

Ustawienia przyjęte przy tej decyzji (bieżąca konfiguracja w
[`app.json`](../../app.json)):

- `newArchEnabled: true` — włączona Nowa Architektura React Native.
- `experiments.reactCompiler: true` — automatyczna memoizacja przez React Compiler.
- `experiments.typedRoutes: true` — typowane trasy (bezpieczeństwo nawigacji w czasie kompilacji).
- `scheme: "mygym"` — deep linking.
- Nawigacja główna oparta o `Tabs` z Expo Router (zob. [`app/_layout.tsx`](../../app/_layout.tsx)).

Ścieżki wynikają ze struktury plików, np.
[`app/workout/index.tsx`](../../app/workout/index.tsx) definiuje trasę `/workout`.

## Konsekwencje

### Pozytywne

- Minimum konfiguracji natywnej; szybkie uruchomienie (`expo start`) i wsparcie OTA.
- Cross-platform „za darmo” (iOS / Android / web) z jednego kodu.
- Mniej boilerplate'u nawigacji niż w ręcznie konfigurowanym React Navigation —
  routing wynika ze struktury folderów.
- Typowane trasy redukują błędy nawigacji.

### Negatywne / kompromisy

- Zależność od cyklu wydawniczego Expo i częściowy **vendor lock-in**.
- Moduły natywne spoza ekosystemu Expo wymagają dev/custom buildów.
- Aktualizacje Expo i funkcji takich jak React Compiler wymagają sprawdzenia
  zgodności bibliotek.

## Rozważane alternatywy

- **Goły React Native (bare workflow)** — większa kontrola nad warstwą natywną,
  ale znacznie wyższy koszt utrzymania; odrzucone na rzecz szybkości MVP.
- **React Navigation konfigurowane ręcznie** — bardziej elastyczne, ale więcej
  kodu; Expo Router i tak korzysta z React Navigation pod spodem.

## Historia zmian

- 2026-12-28 — oddzielono pierwotne wersje i ustawienia od bieżącej konfiguracji.
  Wybór Expo i Expo Router pozostaje bez zmian.
