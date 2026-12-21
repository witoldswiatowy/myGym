# ADR 0004: Izolacja dostępu do danych wzorcem Repository

- **Status:** Zaakceptowany
- **Data:** 2026-06-30
- **Decydenci:** zespół myGym

## Kontekst

Warstwą trwałości w MVP jest AsyncStorage ([ADR 0003](0003-offline-first-z-asyncstorage.md)),
ale jest to wybór taktyczny — w przyszłości realne jest przejście na SQLite lub
inne rozwiązanie. Gdyby komponenty UI i hooki odwoływały się bezpośrednio do
AsyncStorage, taka migracja oznaczałaby zmiany rozsiane po całej aplikacji.
Zespół z tłem Java/Angular zna i ceni wzorzec repozytorium (odpowiednik
`@Repository` / serwisu danych).

## Decyzja

Cały dostęp do danych przechodzi przez **moduły-repozytoria** udostępniane jako
obiekty z metodami asynchronicznymi:

- [`ExerciseRepository`](../../src/repositories/exercise.repository.ts) — `getAll`,
  `add`, `resetToSeed`.
- [`WorkoutRepository`](../../src/repositories/workout.repository.ts) — `getTrainingDays`,
  `getExercisesForTrainingDay`, `getSetsForWorkoutExercise`, `updateSet`,
  `updateSets`, `getWorkoutDetails`.
- Składanie danych z kilku repozytoriów na potrzeby ekranu należy do serwisu
  aplikacyjnego, nie do jednego repozytorium. Przykładem jest
  [`WorkoutDetailsService`](../../src/services/workout-details.service.ts),
  który łączy szczegóły treningu z nazwami ćwiczeń przez wąskie kontrakty źródeł.

Zasady:

- UI i custom hooki **nie wołają AsyncStorage bezpośrednio** — korzystają wyłącznie
  z repozytoriów.
- Repozytoria zależą od kontraktu `KeyValueStore` i `RepositoryLogger`;
  domyślne obiekty używają adaptera AsyncStorage i `console`. Fabryki przyjmują
  te zależności, co umożliwia ich zastępowanie w testach.
- Ekrany składają zależności: wybierają konkretne repozytoria i przekazują je
  hookom przez wąskie kontrakty. Nie wprowadzamy globalnego kontenera DI, dopóki
  nie pojawi się potrzeba współdzielenia lub podmiany implementacji w wielu
  miejscach.
- Repozytoria zwracają **modele domenowe** z [`src/models`](../../src/models).
- Szczegóły trwałości (klucze, serializacja JSON, seedowanie) są ukryte wewnątrz
  repozytorium.

## Konsekwencje

### Pozytywne

- Jeden punkt zmiany przy migracji storage (np. AsyncStorage → SQLite).
- Czytelny podział: UI = prezentacja, repozytorium = dane.
- Łatwiejsze testowanie logiki danych w izolacji.

### Negatywne / kompromisy

- Dodatkowa warstwa pośrednia.
- Obecnie repozytoria realizują też **filtrowanie i sortowanie** (np. po `order`,
  `index`) — to mieszanie odpowiedzialności „dostęp do danych” z „logiką zapytań”,
  wynikające z braku zapytań w AsyncStorage. Pozostaje to świadomym kompromisem
  do czasu użycia storage z mechanizmem zapytań.
- Aplikacja używa domyślnych obiektów repozytoriów, utworzonych przez fabryki.
  Globalny provider nadal nie jest potrzebny; ekrany przekazują repozytoria
  hookom przez wąskie kontrakty.
