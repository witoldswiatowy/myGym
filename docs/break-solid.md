# Naruszenia SOLID w repozytorium myGym

> Dokument analityczny. Wskazuje miejsca w kodzie, które łamią (lub naginają)
> zasady SOLID, wyjaśnia **dlaczego** oraz proponuje kierunek naprawy.
> Część z tych kompromisów jest **świadoma i udokumentowana w ADR** — zaznaczam to
> przy konkretnych punktach. Celem nie jest „naprawić wszystko za wszelką cenę",
> lecz mieć mapę długu architektonicznego.

## Legenda priorytetów

- 🔴 **Wysoki** — realnie utrudnia rozwój/testowanie, warto zaplanować refaktor.
- 🟡 **Średni** — psuje się przy każdej rozbudowie danej funkcji.
- 🟢 **Niski / informacyjny** — kosmetyka lub ryzyko na przyszłość.

## Podsumowanie

| Zasada                        | Najważniejsze naruszenie                                                                | Priorytet |
| ----------------------------- | --------------------------------------------------------------------------------------- | --------- |
| **S** – Single Responsibility | Odpowiedzialności `WorkoutRepository` i hooka treningu                                  | 🟡        |
| **O** – Open/Closed           | Brak otwartych punktów z tej analizy                                                    | —         |
| **L** – Liskov Substitution   | Brak hierarchii; wspólne typy serii są wyprowadzane z kontraktów                        | 🟢        |
| **I** – Interface Segregation | I1/I2 rozwiązane; podział read/write repozytorium odłożony                              | 🟢        |
| **D** – Dependency Inversion  | Repozytoria korzystają z wstrzykiwanych portów storage i loggera                       | 🟢        |

---

## S — Single Responsibility Principle

> Moduł powinien mieć jeden powód do zmiany.

~~### S1. 🔴 `ExercisesScreen` robi „wszystko naraz"~~ **DONE**

**Lokalizacja:** [app/exercises/index.tsx](../app/exercises/index.tsx)

Komponent ekranu jednocześnie:

- ładuje dane z repozytorium ([linia 38](../app/exercises/index.tsx#L38)),
- buduje 7 słowników lookup (`muscleNameById`, `muscleNameEnById`,
  `muscleGroupIndexById`, `muscleGroupIdByMuscleId`, `muscleColorById`,
  `equipmentNameById`, `tagNameById`) — [linie 40–73](../app/exercises/index.tsx#L40-L73),
- trzyma logikę sortowania ([handleSort, linia 76](../app/exercises/index.tsx#L76))
  i cały komparator ([sortedExercises, linie 95–145](../app/exercises/index.tsx#L95-L145)),
- generuje `id` i buduje model domenowy `Exercise`
  ([handleSaveExercise, linie 143–171](../app/exercises/index.tsx#L143-L171)),
- obsługuje reset danych do seeda ([linie 210–218](../app/exercises/index.tsx#L210-L218)),
- renderuje widok.

**Dlaczego łamie SRP:** ma wiele niezależnych powodów do zmiany (zmiana źródła
danych, zmiana reguł sortowania, zmiana sposobu generowania `id`, zmiana UI).

**Niespójność z ADR:** [ADR 0006](adr/0006-logika-ekranow-w-custom-hookach.md)
mówi, że logika ekranu ma trafiać do **custom hooka** (jak `use-workout-screen`),
a komponent ma być prezentacyjny. Tu hooka brakuje — cała logika jest „inline".

**Propozycja:** wydzielić `use-exercises-screen.ts` (ładowanie, stan, słowniki,
sortowanie) oraz osobny moduł sortowania; komponent zostawić jako widok.

### S2. ✅ Łączenie danych ekranu w `WorkoutRepository` — częściowo rozdzielone

**Zrealizowano:** [WorkoutRepository](../src/repositories/workout.repository.ts)
zwraca dane treningu, a łączenie ich z nazwami ćwiczeń wykonuje
[WorkoutDetailsService](../src/services/workout-details.service.ts). Serwis
otrzymuje źródła danych przez wąskie kontrakty i przygotowuje model szczegółów
używany przez ekran.

Filtrowanie i sortowanie rekordów w repozytorium pozostają świadomym kompromisem:
AsyncStorage nie oferuje zapytań, a te operacje są niezbędne do odczytu
konkretnych dni i serii. Rozważenie ich przeniesienia ma sens dopiero po zmianie
warstwy trwałości lub pojawieniu się innego mechanizmu zapytań. Decyzję opisuje
[ADR 0004](adr/0004-wzorzec-repository.md).

### S3. ✅ `use-workout-screen` łączy mapowanie, stan UI i I/O — DONE

**Zrealizowano:** mapowanie formularz↔domena znajduje się w
[workout-set-form.mapper.ts](../src/hooks/workout-set-form.mapper.ts) jako
niezależne funkcje. Hook ekranu treningu nadal orkiestruje stan, I/O i zapis
z debounce, ale nie zawiera już konwersji pól formularza.

Testy mappera sprawdzają wartości zerowe, puste pola i wartości domyślne.
Zachowano dotychczasowe formatowanie i parsowanie danych.

### S4. ✅ Generowanie `id` wewnątrz handlera UI — DONE

**Zrealizowano:** [createExerciseFromFormValues](../src/models/exercise.factory.ts)
buduje model domenowy i generuje jego `id`. Hook ekranu wywołuje fabrykę przy
zapisywaniu ćwiczenia, więc komponent UI nie implementuje strategii tworzenia ID.

---

## O — Open/Closed Principle

> Otwarte na rozszerzanie, zamknięte na modyfikację.

### O1. ✅ Komparator sortowania wymaga modyfikacji przy każdym nowym kluczu

**Lokalizacja:** [sort-exercises.ts](../src/search/sort-exercises.ts)

**Zrealizowano:** wybór komparatora korzysta z mapy strategii `Record<SortKey, …>`.
Nowy klucz sortowania wymaga dodania odpowiadającej mu strategii, bez zmiany
istniejących komparatorów. Zachowano kierunek sortowania, polskie porównywanie
nazw i obsługę brakujących danych; zachowanie sprawdzają testy sortowania.

### O2. ✅ Etykiety/typy serii zduplikowane w wielu miejscach — DONE

**Zrealizowano:** [set-type.ts](../src/models/set-type.ts) jest jednym źródłem
typu `SetType`, listy dostępnych opcji oraz etykiet. Ekran treningu, modal,
model `WorkoutSet`, hook `useWorkoutScreen` i wiersz serii importują z niego
potrzebny element zamiast definiować typy, opcje lub etykiety osobno.

Zachowano istniejące nazwy i kolejność typów (`warmup`, `working`, `drop`,
`failure`), etykiety widoczne w aplikacji oraz sposób zapisu serii. Nie zmieniano
danych treningowych ani pozostałych punktów SOLID.

### O3. ✅ Słownik aliasów językowych w module logiki — DONE

Aliasów wyszukiwania nie definiuje już logika
[filter-exercises.ts](../src/search/filter-exercises.ts). Domyślne aliasy są
przechowywane w [exercise-search-aliases.data.ts](../src/data/exercise-search-aliases.data.ts)
i przekazywane do `filterExercises` przez `FilterOptions`. Test sprawdza również
użycie innego słownika przekazanego przez wywołującego.

---

## L — Liskov Substitution Principle

> Podtyp musi być w pełni zastępowalny za typ bazowy.

### L1. ✅ Niezależne kształty danych serii — DONE

Klasyczne naruszenie Liskov nie występowało w projekcie. Ryzykiem były natomiast
niezależne deklaracje pól wspólnych dla modelu domenowego, formularza i wiersza.

**Zrealizowano:** [WorkoutSetForm](../src/models/workout-set-form.ts) wyprowadza
wspólne pola z modelu `WorkoutSet` przez `Pick`, a pola edytowane w formularzu
zachowują tekstową reprezentację. `WorkoutSetRowData` używa `Pick` z typu
formularza, więc wiersz nie definiuje ponownie typów tych samych pól. Kompilator
wykryje rozbieżności wspólnych kontraktów.

---

## I — Interface Segregation Principle

> Nie zmuszaj klienta do zależności od rzeczy, których nie używa.

### I1. ✅ `ExerciseTableRow` otrzymuje gotowy model wiersza — DONE

**Zrealizowano:** [mapper](../src/components/exercises/exercise-table-row.mapper.ts)
przygotowuje model wiersza z ćwiczenia i potrzebnych słowników.
[useExercisesScreen](../src/hooks/use-exercises-screen.ts) mapuje ćwiczenia po
filtrowaniu i sortowaniu, a [ExerciseTableRow](../src/components/exercises/exercise-table-row.tsx)
otrzymuje gotowe nazwy i kolory zamiast słowników.

Zachowano kolejność i wartości wyświetlane dla brakujących danych oraz pustych
list. Testy mapowania sprawdzają także te przypadki; wyszukiwanie i sortowanie
pozostają bez zmian.

### I2. ✅ Modale dostają wąski kontrakt propsów — DONE

**Lokalizacja:**
[WorkoutSetTypeModalProps](../src/components/workout/workout-set-type-modal.tsx#L9),
[WorkoutWeightUnitModalProps](../src/components/workout/workout-weight-unit-modal.tsx#L8)

**Zrealizowano:** oba modale otrzymują wyłącznie flagę widoczności oraz callbacki
`onClose` i `onSelect` z typem wybranej opcji. Ekran treningu mapuje stan celu na
flagę widoczności i przekazuje zamknięcie jako callback; modale nie dostają
identyfikatorów celu ani setterów stanu rodzica.

Tło i systemowy przycisk powrotu wywołują `onClose`. Wybór typu serii lub
jednostki nadal aktualizuje właściwy set i zamyka modal.

### I3. 🟢 Repozytoria jako monolityczne obiekty (read + write razem) — odłożone

**Lokalizacja:** [WorkoutRepository](../src/repositories/workout.repository.ts#L39)

`WorkoutRepository` nadal udostępnia odczyt i zapis jako jeden obiekt. Jednak
ekran historii korzysta z niego przez wąski kontrakt
[`HistoryScreenRepository`](../src/hooks/use-history-screen.ts), który wymaga
wyłącznie `getTrainingDays`; hook nie zależy od metod zapisu.

Rozdzielenie publicznego obiektu repozytorium na osobne interfejsy odczytu i
zapisu nie daje obecnie wykazanego usprawnienia działania ani testowania ponad
istniejącym wąskim kontraktem hooka. Punkt pozostaje świadomie odłożony do
czasu, gdy pojawi się rzeczywisty konsument wymagający osobnego kontraktu.

---

## D — Dependency Inversion Principle

> Moduły wysokopoziomowe nie powinny zależeć od niskopoziomowych — oba od abstrakcji.

### D1. 🟡 Ekrany wybierają konkretne repozytoria — świadomy composition root

Hooki [useExercisesScreen](../src/hooks/use-exercises-screen.ts),
[useWorkoutScreen](../src/hooks/use-workout-screen.ts) i
[useHistoryScreen](../src/hooks/use-history-screen.ts) przyjmują wąskie kontrakty
zależności, zamiast importować implementacje repozytoriów. Ekrany przekazują im
konkretne obiekty repozytoriów.

Ekrany są tutaj composition root: wybierają implementację i przekazują ją do
logiki. Hooki pozostają niezależne od AsyncStorage i konkretnego repozytorium.
Nie wprowadzamy dodatkowego Contextu ani kontenera DI, dopóki aplikacja nie ma
drugiej implementacji lub potrzeby globalnej podmiany zależności.

~~### D2. 🔴 UI sięga bezpośrednio do plików `*.data.ts`, omijając warstwę danych~~ **DONE**

**Lokalizacja:** [ReferenceDataRepository](../src/repositories/reference-data.repository.ts),
[AddExerciseModal](../src/components/exercises/add-exercise-modal.tsx),
[buildExerciseLookups](../src/search/exercise-lookups.ts).

Dane referencyjne (mięśnie, grupy mięśni, sprzęt i tagi) są pobierane przez
`ReferenceDataRepository`. Komponent formularza i builder lookupów nie importują
bezpośrednio modułów `*.data.ts`; te pozostają źródłem danych repozytorium.
Synchroniczny odczyt zachowuje dotychczasową dostępność statycznych słowników.

Rozwiązanie realizuje zasadę z [ADR 0004](adr/0004-wzorzec-repository.md):
dostęp do danych referencyjnych przechodzi przez repozytorium.

### D3. ✅ `WorkoutRepository` zależy bezpośrednio od `ExerciseRepository` — DONE

`WorkoutRepository` nie łączy już danych ćwiczeń. Składanie szczegółów ekranu
wykonuje [WorkoutDetailsService](../src/services/workout-details.service.ts),
który otrzymuje oba źródła danych przez wąskie kontrakty. Test serwisu używa
atrap i sprawdza także przypadek brakującej nazwy ćwiczenia.

### D4. ✅ Bezpośrednia zależność repozytoriów od storage i logowania — DONE

Repozytoria przyjmują `KeyValueStore` i `RepositoryLogger` w fabrykach.
Domyślna implementacja używa adaptera
[AsyncStorage](../src/storage/async-storage-key-value-store.ts) oraz `console`;
testy mogą przekazać atrapę storage i loggera.

Zachowano klucze, seedowanie i dotychczasowe zachowanie błędów odczytu oraz
zapisu. Testy repozytoriów weryfikują seedowanie, fallback i logowanie błędu.

---

## Co jest zrobione dobrze (świadomie nie ruszamy)

- **Wzorzec Repository** izoluje `AsyncStorage` od UI dla głównych encji
  ([ADR 0004](adr/0004-wzorzec-repository.md)) — kierunek prawidłowy.
- **Logika ekranu treningu w hooku** `use-workout-screen`
  ([ADR 0006](adr/0006-logika-ekranow-w-custom-hookach.md)) — dobre rozdzielenie
  widoku od logiki (warto powtórzyć ten wzorzec na ekranie ćwiczeń — patrz S1).
- **Czyste funkcje wyszukiwania** w
  [filter-exercises.ts](../src/search/filter-exercises.ts) — testowalne w izolacji.
- **`useDebouncedValue`** to mały, jednoodpowiedzialnościowy, reużywalny hook —
  wzorcowy przykład SRP.

## Wynik przeglądu punktów

- **Zrealizowane:** S1, S3, S4, O1, O2, O3, L1, I1, I2, D2, D3, D4.
- **Rozwiązane z zachowaniem świadomego kompromisu:** S2 — łączenie danych
  ekranu przeniesione do serwisu; lokalne filtrowanie i sortowanie pozostają
  przy AsyncStorage do czasu użycia storage z mechanizmem zapytań.
- **Świadomie odłożone:** I3 — obecny wąski kontrakt historii wystarcza, a
  osobny podział read/write repozytorium nie ma wykazanego odbiorcy.
- **Świadoma granica architektury:** D1 — ekrany są composition root, a hooki
  przyjmują wąskie kontrakty. Dodatkowy DI container/Context nie jest potrzebny.

> Uwaga: część punktów to świadomie zaakceptowane kompromisy MVP opisane w ADR.
> Przed większym refaktorem warto zaktualizować/rozszerzyć odpowiednie ADR.
