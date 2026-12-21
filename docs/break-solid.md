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
| **S** – Single Responsibility | `ExercisesScreen` jako „bóg-komponent" (dane + słowniki + sort + tworzenie modelu + UI) | 🔴        |
| **O** – Open/Closed           | Etykiety/typy serii zduplikowane w wielu miejscach                                      | 🟡        |
| **L** – Liskov Substitution   | Brak hierarchii — zamiast tego zduplikowane, „przypadkiem zgodne" typy serii            | 🟢        |
| **I** – Interface Segregation | Komponenty dostają „grube" propsy i pełne settery stanu                                 | 🟡        |
| **D** – Dependency Inversion  | Twarda zależność od konkretnych repozytoriów / `AsyncStorage` / plików `*.data.ts`      | 🔴        |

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

### S2. 🟡 `WorkoutRepository` miesza dostęp do danych z logiką zapytań i prezentacją

**Lokalizacja:** [src/repositories/workout.repository.ts](../src/repositories/workout.repository.ts)

Oprócz czystego odczytu/zapisu repozytorium:

- filtruje i sortuje („logika zapytań") —
  [getExercisesForTrainingDay, linie 50–60](../src/repositories/workout.repository.ts#L50-L60),
  [getSetsForWorkoutExercise, linie 62–70](../src/repositories/workout.repository.ts#L62-L70),
- agreguje i **wzbogaca dane o nazwy ćwiczeń** (łączenie z `ExerciseRepository`
  i budowa `name`) —
  [getWorkoutDetailsWithExerciseInfo, linie 121–166](../src/repositories/workout.repository.ts#L121-L166).

**Dlaczego łamie SRP:** „skąd biorę dane" i „jak je zestawiam pod konkretny ekran"
to dwa różne powody do zmiany. `...WithExerciseInfo` to de facto warstwa
prezentacji/serwis aplikacyjny ubrany w repozytorium.

**Niespójność z ADR:** [ADR 0004](adr/0004-wzorzec-repository.md) sam wymienia to
w „Konsekwencjach negatywnych" jako świadomy kompromis (brak zapytań w AsyncStorage).
Punkt zostaje jako dług do rozważenia (np. osobny `WorkoutService`/selektory).

### S3. 🟡 `use-workout-screen` łączy mapowanie, stan UI i I/O

**Lokalizacja:** [src/hooks/use-workout-screen.ts](../src/hooks/use-workout-screen.ts)

W jednym module: konwersja formularz↔domena
([mapSet/mapSetOrCreate/toWorkoutSet, linie 21–66](../src/hooks/use-workout-screen.ts#L21-L66)),
stan modali wyboru (`typeSelectTarget`, `weightUnitSelectTarget`), ładowanie danych
oraz zapis z debounce.

**Propozycja:** wyciągnąć mapowanie do `set-form.mapper.ts` (czyste funkcje,
łatwe do testów); hook orkiestruje stan i I/O.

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

### O3. 🟢 Słownik aliasów językowych wbity w moduł logiki

**Lokalizacja:** [CROSS_LANG_ALIASES, linie 9–22](../src/search/filter-exercises.ts#L9-L22)

Rozszerzenie wyszukiwania o kolejne synonimy/języki wymaga edycji kodu funkcji.
**Propozycja:** przenieść do danych/konfiguracji i wstrzykiwać przez `FilterOptions`.

---

## L — Liskov Substitution Principle

> Podtyp musi być w pełni zastępowalny za typ bazowy.

### L1. 🟢 Brak hierarchii — ryzyko „przypadkowej zgodności" typów

W projekcie nie ma dziedziczenia klas ani implementacji wspólnych interfejsów,
więc klasyczne naruszenie LSP **nie występuje**. Warto jednak odnotować ryzyko:
kształt pojedynczej serii jest zdefiniowany **niezależnie** w trzech miejscach —
[`WorkoutSet`](../src/models/WorkoutSet.ts),
[`SetForm` w use-workout-screen.ts](../src/hooks/use-workout-screen.ts#L9-L19) oraz
[`WorkoutSetRowData` w workout-set-row.tsx](../src/components/workout/workout-set-row.tsx#L8-L15).

Dzięki strukturalnemu typowaniu TS „pasują do siebie" przez przypadek, a nie przez
wspólny kontrakt. Rozjazd jednej definicji złamie zastępowalność **po cichu**
(bez błędu kompilacji w oczywistym miejscu). **Propozycja:** wspólny typ bazowy
i typy pochodne (`Pick`/`Omit`) zamiast trzech niezależnych deklaracji.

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

### D1. 🔴 Ekrany i hooki zależą od konkretnych repozytoriów — częściowo otwarte

**Wykonany krok:** [useExercisesScreen](../src/hooks/use-exercises-screen.ts)
przyjmuje jako argument wąski kontrakt repozytorium (`getAll`, `add`,
`resetToSeed`), zamiast importować konkretną implementację.
[ExercisesScreen](../app/exercises/index.tsx) przekazuje mu `ExerciseRepository`.

[useWorkoutScreen](../src/hooks/use-workout-screen.ts) przyjmuje wąski kontrakt
obejmujący `getWorkoutDetailsWithExerciseInfo` i `updateSets`.
[WorkoutScreen](../app/workout/index.tsx) przekazuje mu `WorkoutRepository`.

[useHistoryScreen](../src/hooks/use-history-screen.ts) przyjmuje wąski kontrakt
z metodą `getTrainingDays`. [HistoryScreen](../app/history/index.tsx) przekazuje
mu `WorkoutRepository`; hook nie zależy od konkretnej implementacji.

Ekrany nadal wybierają konkretne implementacje repozytoriów i przekazują je
hookom. Dzięki temu wybór źródła danych pozostaje po stronie ekranu, a logika
hooka zależy tylko od potrzebnego mu kontraktu.

**Skutek:** hooki można testować z atrapami repozytoriów, ale ekrany nadal
wybierają i importują konkretne implementacje.
**Niespójność z ADR:** [ADR 0004](adr/0004-wzorzec-repository.md) wprost wskazuje
to jako kompromis i sugeruje rozważenie interfejsu, gdy pojawi się potrzeba testów.
**Propozycja:** rozważyć kontrakty repozytoriów i przekazywanie zależności
przez parametr/Context także dla pozostałych miejsc.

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

### D3. 🟡 `WorkoutRepository` zależy bezpośrednio od `ExerciseRepository`

**Lokalizacja:**
[import, linia 8](../src/repositories/workout.repository.ts#L8),
[użycie w getWorkoutDetailsWithExerciseInfo, linie 121–166](../src/repositories/workout.repository.ts#L121-L166)

Zależność moduł→moduł na konkretach, nie przez abstrakcję — utrudnia testowanie i
zwiększa sprzężenie między repozytoriami.

### D4. 🟡 Twarda zależność od `AsyncStorage` i `console`

**Lokalizacja:**
[exercise.repository.ts](../src/repositories/exercise.repository.ts#L3),
[workout.repository.ts](../src/repositories/workout.repository.ts#L10)

Repozytoria bezpośrednio wołają `AsyncStorage` oraz `console.error/console.log`.
Mechanizm trwałości jest dobrze ukryty przed resztą aplikacji (plus), ale wewnątrz
brak abstrakcji `KeyValueStore`/loggera utrudnia podmianę (np. na SQLite) i testy.
**Propozycja:** cienki interfejs storage + wstrzykiwany logger.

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

## Rekomendowana kolejność działań

1. ~~**D2** — przenieść dostęp do słowników za repozytorium/serwis (szybkie, spójne z ADR 0004).~~ **DONE**
2. ~~**S1** — wydzielić `use-exercises-screen` + moduł sortowania (odciąża „bóg-komponent").~~ **DONE**
3. **D1** — kontynuować wprowadzanie kontraktów repozytoriów i DI dla pozostałych zależności.
4. ~~**O1** — strategie sortowania.~~ **DONE** ~~**O2** — jedno źródło typów serii.~~ **DONE**
5. ~~**I2 / I1** — zwęzić kontrakty propsów (callbacki zamiast setterów, view-model wiersza).~~ **DONE**
6. Pozostałe (**S2/S3/S4, O3, D3/D4, L1**) — adresować przy okazji refaktorów danych funkcji.

> Uwaga: część punktów to świadomie zaakceptowane kompromisy MVP opisane w ADR.
> Przed większym refaktorem warto zaktualizować/rozszerzyć odpowiednie ADR.
