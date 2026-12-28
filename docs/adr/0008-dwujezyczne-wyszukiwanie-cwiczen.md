# ADR 0008: Dwujęzyczne, tolerancyjne wyszukiwanie ćwiczeń

- **Status:** Zaakceptowany
- **Data:** 2026-06-30
- **Decydenci:** zespół myGym

## Kontekst

Użytkownicy są polskojęzyczni, ale terminologia treningowa jest często angielska
(„shoulders”, „chest”, „lats”) — ta sama partia mięśniowa bywa nazywana na kilka
sposobów w obu językach. Ćwiczenia mają w modelu `name`, `nameEn` oraz `aliases`.
Wyszukiwarka powinna **tolerować pomijanie znaków diakrytycznych** i działać
niezależnie od języka wpisanego hasła. Całość ma działać offline
([ADR 0003](0003-offline-first-z-asyncstorage.md)).

## Decyzja

Implementujemy **własny moduł filtrujący** po stronie klienta:
[`src/search/filter-exercises.ts`](../../src/search/filter-exercises.ts).

Mechanizm:

- **Normalizacja tekstu** — `NFD`, usunięcie znaków łączących z zakresu
  `\u0300–\u036F`, `toLowerCase` i `trim`. Dzięki temu „mięśnie” i „MIESNIE”
  są traktowane tak samo.
- **Budowanie tekstu wyszukiwania** dla ćwiczenia z: `name`, `nameEn`, `aliases`
  oraz nazw mięśnia w wersji PL i EN.
- **Słownik aliasów międzyjęzykowych** — [`EXERCISE_SEARCH_ALIASES`](../../src/data/exercise-search-aliases.data.ts)
  jest przechowywany osobno i przekazywany przez opcję `aliases` do modułu
  filtrującego. Słownik rozszerza zapytanie, np. o „barki” po wpisaniu „shoulders”.
- **Filtrowanie w pamięci** na liście ćwiczeń; wejście (`query`) jest debounce'owane
  na poziomie hooka ([ADR 0006](0006-logika-ekranow-w-custom-hookach.md)).

## Konsekwencje

### Pozytywne

- Tolerancyjne, dwujęzyczne wyszukiwanie bez połączenia z siecią.
- Brak zależności od zewnętrznych usług/bibliotek wyszukiwania.
- Pełna kontrola nad regułami dopasowania (aliasy, diakrytyki).

### Negatywne / kompromisy

- **Ręczne utrzymanie słownika** — nowe synonimy trzeba dopisywać.
- Normalizacja nie zastępuje wszystkich liter ich odpowiednikami bez znaków
  diakrytycznych, np. `ł` nie jest zamieniane na `l`.
- Brak **fuzzy matchingu** / tolerancji literówek (dopasowanie po `includes`).
- Złożoność **liniowa** względem liczby ćwiczeń — wystarczająca dla setek pozycji,
  ale nie dla bardzo dużych zbiorów.

## Rozważane alternatywy

- **Biblioteka fuzzy (np. Fuse.js)** — dałaby tolerancję literówek i ranking trafności;
  możliwa do wprowadzenia później, jeśli pojawi się taka potrzeba.
- **Wyszukiwanie po stronie bazy (np. SQLite FTS)** — sensowne dopiero po migracji
  trwałości z AsyncStorage na SQLite.

## Historia zmian

- 2026-12-28 — zaktualizowano nazwę i lokalizację słownika aliasów oraz opis
  granic normalizacji. Zasada wyszukiwania PL/EN offline pozostaje bez zmian.
