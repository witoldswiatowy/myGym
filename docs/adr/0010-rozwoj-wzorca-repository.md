# ADR 0010: Rozwój wzorca Repository (ADR 0004 v2)

- **Status:** Proponowany
- **Data:** 2026-12-27
- **Decydenci:** zespół myGym
- **Powiązany ADR:** [0004 — Izolacja dostępu do danych wzorcem Repository](0004-wzorzec-repository.md)

## Kontekst

ADR 0004 opisuje pierwotną decyzję o izolowaniu dostępu do danych w
repozytoriach. Po refaktorze SOLID część jego opisu implementacji jest już
historyczna: repozytoria ćwiczeń i treningów powstają w fabrykach, a ich
zależności można podmienić.

Ten dokument opisuje wprowadzone zmiany jako propozycję rozwinięcia ADR 0004.
Nie zmienia jego statusu ani nie przesądza jeszcze o docelowym miejscu
składania zależności.

## Proponowana decyzja

- Zachowujemy repozytoria jako granicę dostępu do danych. Hooki nie odwołują się
  bezpośrednio do AsyncStorage.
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
- Filtrowanie i sortowanie potrzebne do odczytu danych pozostają obecnie w
  repozytorium treningu. Przy AsyncStorage są wykonywane w pamięci.

## Składanie zależności — do przeglądu

Obecnie [ekran treningu](../../app/workout/index.tsx) tworzy serwis z
konkretnych repozytoriów i przekazuje hookowi obiekt łączący operacje odczytu
i zapisu. Hooki ekranów przyjmują wąskie kontrakty zamiast importować konkretne
repozytoria.

Umieszczenie składania zależności w ekranie jest aktualnym rozwiązaniem, a nie
zatwierdzoną zasadą docelową. Można je przenieść do osobnego modułu po
porównaniu prostoty ekranu z kosztem dodatkowej warstwy. Wprowadzenie Contextu
lub kontenera DI nie jest konieczne wyłącznie do takiego przeniesienia.

## Konsekwencje

### Pozytywne

- Serwis i repozytoria można testować z atrapami swoich zależności.
- Repozytorium treningu nie odpowiada za dołączanie nazw ćwiczeń.
- Inny adapter klucz–wartość można przekazać przez istniejący kontrakt.

### Negatywne / kompromisy

- Dochodzą fabryki, kontrakty i warstwa serwisu, które trzeba utrzymywać.
- Repozytoria nadal operują na danych JSON pod kluczami. Migracja do relacyjnych
  tabel i zapytań SQLite wymagałaby dalszych zmian, nie tylko podmiany adaptera.
- Filtrowanie i sortowanie w pamięci pozostają do ponownej oceny przy zmianie
  potrzeb lub mechanizmu trwałości.
- Nie rozdzielamy na razie publicznego API repozytorium treningu na część do
  odczytu i część do zapisu: [hook historii](../../src/hooks/use-history-screen.ts)
  już korzysta z wąskiego kontraktu obejmującego tylko `getTrainingDays`.
  Wrócimy do podziału, gdy pojawi się konsument, któremu nie wystarczy taki
  kontrakt.
