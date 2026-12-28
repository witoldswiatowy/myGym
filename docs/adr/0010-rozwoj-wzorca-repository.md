# ADR 0010: Rozwój wzorca Repository (ADR 0004 v2)

- **Status:** Zaakceptowany
- **Data:** 2026-12-27
- **Decydenci:** zespół myGym
- **Zastępuje:** [ADR 0004 — Izolacja dostępu do danych wzorcem Repository](0004-wzorzec-repository.md)
- **Charakter:** rozwiązanie tymczasowe; utrzymujemy granicę dostępu do danych,
  ale nie przesądzamy o przyszłym składaniu zależności ani implementacji zapisu.

## Kontekst

ADR 0004 opisuje pierwotną decyzję o izolowaniu dostępu do danych w
repozytoriach. Po refaktorze SOLID część jego opisu implementacji jest już
historyczna: repozytoria ćwiczeń i treningów powstają w fabrykach, a ich
zależności można podmienić.

Ten ADR zastępuje opis repozytoriów z ADR 0004, zachowując decyzję o izolacji
dostępu do danych.

## Decyzja

- Repozytoria pozostają granicą dostępu do danych. UI i hooki korzystają
  z repozytoriów lub serwisów opartych na repozytoriach, a nie bezpośrednio
  z AsyncStorage.
- Repozytoria zwracają [modele domenowe](../../src/models). Klucze, serializacja
  JSON i seedowanie są szczegółami warstwy danych, niewidocznymi dla UI i hooków.
- Fabryki
  [`createExerciseRepository`](../../src/repositories/exercise.repository.ts)
  i [`createWorkoutRepository`](../../src/repositories/workout.repository.ts)
  przyjmują kontrakty `KeyValueStore` i `RepositoryLogger`. Domyślne obiekty
  używają [AsyncStorage](../../src/storage/async-storage-key-value-store.ts)
  i `console`; testy mogą przekazać atrapy.
- Łączenie szczegółów treningu z nazwami ćwiczeń wykonuje
  [`WorkoutDetailsService`](../../src/services/workout-details.service.ts),
  który przyjmuje oba źródła przez wąskie kontrakty. Repozytorium treningu nie
  musi bezpośrednio korzystać z repozytorium ćwiczeń.

## Rozwiązanie tymczasowe

Obecnie [ekran treningu](../../app/workout/index.tsx) tworzy serwis z
konkretnych repozytoriów i przekazuje hookowi obiekt łączący operacje odczytu
i zapisu. Hooki ekranów przyjmują wąskie kontrakty zamiast importować konkretne
repozytoria.

Na razie składamy zależności w ekranach. Nie oznacza to wyboru docelowego
miejsca ani potrzeby dodania Contextu lub kontenera DI.

W MVP pozostajemy przy zapisie JSON w AsyncStorage zgodnie z
[ADR 0003](0003-offline-first-z-asyncstorage.md). Filtrowanie i sortowanie
potrzebne do odczytu treningu pozostają w repozytorium i działają w pamięci.

## Warunki ponownej oceny

- Zmieniamy lokalny mechanizm zapisu lub rosnący koszt odczytu uzasadnia
  zmianę sposobu filtrowania i sortowania.
- Zaczynamy wdrażać synchronizację opisaną w [ADR 0009](0009-offline-first-i-przyszly-backend.md).
- Składanie tych samych zależności zaczyna się powtarzać w kilku ekranach.
- Pojawia się konsument, któremu nie wystarcza obecny wąski kontrakt i ma
  uzasadnioną potrzebę rozdzielenia publicznego API odczytu i zapisu.

## Konsekwencje

### Pozytywne

- Serwis i repozytoria można testować z atrapami swoich zależności.
- Repozytorium treningu nie odpowiada za dołączanie nazw ćwiczeń.
- Inny adapter klucz–wartość można przekazać przez istniejący kontrakt.

### Negatywne / kompromisy

- Dochodzą fabryki, kontrakty i warstwa serwisu, które trzeba utrzymywać.
- Repozytoria nadal operują na danych JSON pod kluczami. Migracja do relacyjnych
  tabel i zapytań SQLite wymagałaby dalszych zmian, nie tylko podmiany adaptera.
- Nie rozdzielamy na razie publicznego API repozytorium treningu na część do
  odczytu i część do zapisu: [hook historii](../../src/hooks/use-history-screen.ts)
  już korzysta z wąskiego kontraktu obejmującego tylko `getTrainingDays`.

## Historia zmian

- 2026-12-28 — zaakceptowano ADR jako tymczasowe rozwiązanie zastępujące
  ADR 0004, zachowano zasady izolacji i opisano warunki ponownej oceny.
