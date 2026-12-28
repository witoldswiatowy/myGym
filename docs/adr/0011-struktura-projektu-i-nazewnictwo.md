# ADR 0011: Struktura projektu i nazewnictwo plików

- **Status:** Zaakceptowany
- **Data:** 2026-12-28
- **Decydenci:** zespół myGym
- **Zastępuje:** [ADR 0007](0007-struktura-projektu-i-konwencje.md)

## Kontekst

Dotychczasowy podział routingu, UI, logiki i danych nadal jest przydatny.
W katalogu modeli część plików ma nazwy w PascalCase zgodnie z poprzednim
ADR-em, a część już używa kebab-case. Pojawiły się też osobne moduły usług
i trwałości danych. Expo Router odczytuje pliki z katalogu tras, więc pliki
zawierające tylko style nie powinny być w nim umieszczane.

## Decyzja

### Podział katalogów

- [`app/`](../../app) zawiera trasy i layouty Expo Router. Plik trasy może
  renderować ekran i składać jego zależności zgodnie z
  [ADR 0010](0010-rozwoj-wzorca-repository.md). Logika domenowa, współdzielone
  komponenty i pliki stylów pozostają poza katalogiem tras.
- [`src/`](../../src) zawiera kod aplikacji:
  - `components/` — UI, podzielone według funkcji; `common/` na elementy wspólne.
  - `hooks/` — logika ekranów i reużywalne hooki ([ADR 0006](0006-logika-ekranow-w-custom-hookach.md)).
  - `models/` — typy domenowe i związane z nimi funkcje.
  - `repositories/` i `storage/` — dostęp do danych oraz kontrakty i adaptery trwałości.
  - `services/` — logika składająca dane lub operacje z kilku źródeł.
  - `data/` — dane startowe i słowniki.
  - `search/` — reguły wyszukiwania i sortowania.
  - `theme/` — współdzielone tokeny stylów, np. odstępy.

Style komponentu trzymamy obok niego w pliku `*.style.ts` z `StyleSheet`;
wartości współdzielone pochodzą z tokenów, zamiast powtarzać się w ekranach.

### Nazewnictwo i kontrola jakości

- Nazwy plików kodu zapisujemy w **kebab-case**, także dla modeli
  (np. `workout-set.ts` zamiast `WorkoutSet.ts`). Zachowujemy nazwy i składnię
  wymagane przez Expo Router i narzędzia, np. `_layout.tsx`, `[id].tsx`
  i `eslint.config.js`.
- Nazwy typów i komponentów w kodzie pozostają w PascalCase. Zmiana nazwy
  pliku nie wymaga zmiany nazwy eksportowanego typu lub komponentu.
- Nadal sprawdzamy kod przez [ESLint](../../eslint.config.js) we flat config
  z `eslint-config-expo`. Zasady testów opisuje [ADR 0012](0012-testy-jednostkowe-w-vitest.md).

## Konsekwencje

- Jedna konwencja ułatwia wyszukiwanie plików i eliminuje wyjątek dla modeli.
- Pliki stylów poza katalogiem tras nie tworzą dodatkowych tras.
- Zmiana istniejących nazw wymaga aktualizacji importów. Przeniesienie stylów
  i ujednolicenie nazw śledzą zadania B-011 i B-012 w [backlogu](../backlog.md).

## Rozważane alternatywy

- **PascalCase dla plików modeli** — nazwa pliku odpowiada nazwie typu,
  ale utrzymuje osobną regułę dla jednej warstwy i nie pasuje do plików
  modeli eksportujących też funkcje albo stałe.
