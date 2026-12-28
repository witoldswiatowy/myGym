# ADR 0012: Testy jednostkowe w Vitest

- **Status:** Zaakceptowany
- **Data:** 2026-12-28
- **Decydenci:** zespół myGym

## Kontekst

Wyszukiwanie, sortowanie, mapowanie danych, repozytoria i serwisy można
sprawdzać bez uruchamiania Expo i renderowania ekranów. Projekt ma już takie
testy w Vitest; zapisujemy tę praktykę, żeby nie utrzymywać drugiego narzędzia
do tych samych testów.

## Decyzja

- Do testów jednostkowych logiki niewymagającej renderowania React Native
  używamy **Vitest**. `npm test` uruchamia `vitest run` z
  [`package.json`](../../package.json).
- Plik `*.spec.ts` umieszczamy obok testowanego modułu, np.
  [`filter-exercises.spec.ts`](../../src/search/filter-exercises.spec.ts)
  obok [`filter-exercises.ts`](../../src/search/filter-exercises.ts).
- Dostęp do zasobów, takich jak pamięć telefonu, zastępujemy w testach
  wstrzykiwanymi atrapami tam, gdzie to możliwe. Przykładowo
  [test repozytorium treningu](../../src/repositories/workout.repository.spec.ts)
  przekazuje atrapę pamięci zamiast zapisywać dane w AsyncStorage.

## Konsekwencje

- Logikę można sprawdzać lokalnie bez uruchamiania Expo lub telefonu.
- Wynik testów jednostkowych nie potwierdza działania interfejsu, nawigacji
  ani zgodności z urządzeniem. Ten ADR nie wybiera narzędzia do testów UI.
- Porządki w konfiguracji i uzupełnienie testów pozostają w B-016
  w [backlogu](../backlog.md).

## Rozważane alternatywy

- **Przeniesienie obecnych testów do Jest** — wymagałoby dostosowania
  konfiguracji i testów bez korzyści dla obecnego zakresu. Gdy
  pojawi się potrzeba automatycznych testów UI, narzędzie dobierzemy do niej
  osobno.
