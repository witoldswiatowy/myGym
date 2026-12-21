# Plan pracy nad break-solid

## Cel i zakres

Przeanalizować wszystkie pozostałe lub częściowo otwarte punkty
[break-solid.md](break-solid.md), zachowując działanie aplikacji oraz możliwość
przeglądu małych zmian. Punkt może zostać rozwiązany kodem, uznany za już
zrealizowany albo świadomie odłożony z uzasadnieniem. Nie wprowadzamy
abstrakcji wyłącznie po to, aby oznaczyć punkt jako zakończony.

Punkt wyjścia: branch `fix-solid`, commit `236f418`. W dokumencie jest 15
punktów: 6 oznaczonych jako zakończone i 9 do ponownej weryfikacji. Ich liczba
nie oznacza koniecznie dziewięciu refaktorów ani dziewięciu iteracji.

## Zasady pętli

Po wyraźnym poleceniu użytkownika rozpoczęcia pętli:

1. Sprawdź bieżący stan kodu i drzewa Git. Wybierz niewielki zakres z poniższej
   listy; zapisz krótki prompt, cel i kryteria akceptacji dla danej iteracji.
   Nie zakładaj, że stary opis w dokumencie nadal odpowiada kodowi.
2. Wprowadź tylko wybrany, ograniczony zakres i związane z nim testy oraz dokumentację.
   Zachowaj UX, istniejące dane i format zapisu. Nie zmieniaj zależności,
   migracji danych ani zachowania aplikacji bez odrębnej decyzji użytkownika.
3. Uruchom adekwatną, możliwie małą walidację, w tym kontrolę typów i testy
   obejmujące zmianę. Dla refaktorów wrażliwych na dane uwzględnij testy
   zachowania istniejącego kodu. Polecenia uruchamiaj osobno; nie uruchamiaj
   `npm`, `npx`, `yarn` ani `nx`. Jeśli potrzebne narzędzia są niedostępne,
   odnotuj ograniczenie i wykonaj bezpieczne alternatywne kontrole, jeśli są
   dostępne.
4. Sprawdź zakres zmian i utwórz commit implementacji. Nie dodawaj cudzych lub
   niezwiązanych zmian. Nazwy commitów dopasuj do dotychczasowego stylu `step_...`.
5. Zleć niezależny code review osobnemu subagentowi, wskazując dokładny commit
   lub zakres commitów oraz kryteria akceptacji. Osobny kontekst nie gwarantuje
   innego modelu. Jeśli review nie jest dostępne, zatrzymaj się.
6. Zweryfikuj uwagi recenzenta. Popraw uzasadnione problemy, ponów właściwą
   walidację i utwórz osobny commit poprawek. Po istotnych poprawkach ponów
   review zmienionego zakresu; powtarzaj do rozstrzygnięcia istotnych uwag.
   Jeśli poprawek nie ma, nie twórz pustego commita.
7. Zapisz krótki wynik iteracji w tym planie: punkty, commity, walidację,
   wynik review i ewentualne ograniczenia. Zaktualizuj opis punktów w
   `break-solid.md` zgodnie z rzeczywistym stanem.

Przy istotnej decyzji architektonicznej, konflikcie z ADR, ryzyku regresji,
niemożliwej walidacji lub nierozstrzygniętej uwadze review wybierz
najbezpieczniejszą opcję: odłóż dany punkt, zapisz uzasadnienie i kontynuuj
pozostałe niezależne kroki. Nie wprowadzaj zmian danych ani nie podejmuj
destrukcyjnych działań. Nie wykonuj push, merge ani usuwania branchy.
Nie zmieniaj historii istniejących commitów.

## Kolejka punktów do weryfikacji

Kolejność jest wstępna. Kolejne małe prompty powstają na początku iteracji,
na podstawie aktualnego kodu; zależne punkty można podzielić lub połączyć.

- [x] **S4 — identyfikator ćwiczenia.** Sprawdź, czy
  `createExerciseFromFormValues` rzeczywiście rozwiązuje opisany problem.
  Jeśli tak, popraw opis i status zamiast ponownie przenosić logikę. Nie zmieniaj
  strategii identyfikatorów ani istniejących danych.
- [x] **I3 — zakres kontraktów repozytorium.** Sprawdź, co zapewniają obecne
  wąskie kontrakty hooków, w szczególności historii. Oceń, czy pozostały problem
  uzasadnia zmianę, czy wystarczy udokumentować świadomy kompromis. Punkt
  odłożony: hook historii zależy tylko od `getTrainingDays`; rozdzielanie
  publicznego repozytorium read/write nie przynosi obecnie wykazanej korzyści.
- [x] **S3 — mapowanie serii.** Wydzielono konwersje formularz ↔ domena do
  czystych funkcji w `src/hooks/workout-set-form.mapper.ts`. Testy obejmują zero,
  puste pola i wartości domyślne; hook zachował dotychczasowe I/O i debounce.
- [x] **L1 — typy serii.** `WorkoutSetForm` wyprowadza wspólne pola z
  `WorkoutSet`; `WorkoutSetRowData` wyprowadza swój podzbiór przez `Pick`.
  Formularz zachowuje tekstowe pola edytowalne, bez hierarchii niepotrzebnych
  typów.
- [x] **O3 — aliasy wyszukiwania.** Aliasów nie ma już w module logiki:
  przechowuje je `src/data/exercise-search-aliases.data.ts` i hook ekranu
  przekazuje je w `FilterOptions`. Test sprawdza konfigurację przekazaną przez
  wywołującego.
- [x] **S2 — odpowiedzialności repozytorium treningu.** Wzbogacanie danych
  nazwami ćwiczeń przeniesiono do serwisu. Filtrowanie i sortowanie pozostają
  świadomym kompromisem `AsyncStorage`, opisanym w ADR 0004.
- [x] **D3 — zależność między repozytoriami.** `WorkoutDetailsService` dostaje
  źródła przez wąskie kontrakty; `WorkoutRepository` nie importuje
  `ExerciseRepository`. Test obejmuje również brak nazwy ćwiczenia.
- [x] **D1 — miejsca składania zależności.** Ekrany są composition root:
  wybierają implementacje i przekazują je hookom przez wąskie kontrakty.
  Pozostawiono ten prosty układ; Context/kontener DI nie ma obecnie uzasadnienia.
- [x] **D4 — trwałość i logowanie.** Repozytoria przyjmują `KeyValueStore` i
  `RepositoryLogger`; domyślny adapter to AsyncStorage. Testy pokrywają
  seedowanie i dotychczasowy fallback/logowanie przy błędzie odczytu.

## Zakończenie

Po rozpatrzeniu wszystkich punktów sprawdź końcową walidację, stan dokumentacji
i niezależny przegląd. Zgłoś użytkownikowi ograniczenia, w tym brak testów na
urządzeniu, jeśli nie zostały wykonane. Następnie usuń ten plik w ostatnim
commicie brancha, tak aby historia zawierała plan, ale końcowe drzewo go nie
zawierało. Plan pozostanie widoczny w historii tylko przy zachowaniu tych
commitów; squash merge nie zachowuje ich osobno.

## Wyniki iteracji

- **S4 — zamknięty przez korektę dokumentacji.** Kod już generuje ID w
  `src/models/exercise.factory.ts`; przestarzały opis w `break-solid.md`
  poprawiony na DONE. Brak zmian w zachowaniu aplikacji. Implementacja i plan
  workflow zatwierdzone w `110d102`. Review agenta nie był dostępny; weryfikacja
  kodu potwierdza opis.
- **I3 — świadomie odłożony.** `useHistoryScreen` przyjmuje wyłącznie kontrakt
  `getTrainingDays`; samo repozytorium pozostaje monolityczne, ale nie ma
  obecnie uzasadnienia dla dodatkowego podziału. Dokumentacja wskazuje warunek
  ponownego rozważenia. Commit `74360dd`; review bez istotnych uwag.
- **S3 — wykonany.** Mapowanie formularza serii przeniesione do
  `src/hooks/workout-set-form.mapper.ts`. `tsc --noEmit` przeszedł, a Vitest
  przeszedł 18/18 testów. Commit implementacji: `2bc6312`. Review zwrócił uwagę
  na brak testu parsowania dziesiętnego i zachowania jednostki `lb`; dodano test
  regresyjny, bez zmiany implementacji. Po poprawce `tsc --noEmit` przeszedł,
  a Vitest 19/19. Commit poprawki review: `e9a0922`; review ponowne bez uwag.
- **L1 — implementacja i kontrola typów zakończone.** `WorkoutSetForm` i
  `WorkoutSetRowData` wyprowadzają współdzielone pola przez `Pick`. TypeScript
  i Vitest przeszły; commit `4142937`. Review bez istotnych uwag.
- **O3 — implementacja i testy zakończone.** Aliasów dostarcza konfiguracja
  `EXERCISE_SEARCH_ALIASES` w `FilterOptions`; dołączono test wstrzykniętego
  słownika. `tsc --noEmit` przeszedł, a Vitest 20/20. Commit implementacji:
  `c69e436`. Review potwierdził zachowanie wyszukiwania; poprawiono jego uwagę
  o nieaktualnym statusie w planie w kolejnym commicie.
- **S2/D3 — implementacja i testy zakończone.** Wzbogacanie danych treningu
  nazwami ćwiczeń przeniesiono do serwisu wstrzykującego źródła przez kontrakty.
  `tsc --noEmit` przeszedł, Vitest 21/21. Filtrowanie i sortowanie pozostają
  kompromisem opisanym w ADR 0004. Commit `a3e4f79`; review bez istotnych uwag.
- **D1 — świadomie zamknięty na obecnym poziomie.** Ekrany składają zależności;
  hooki używają wąskich kontraktów. ADR 0004 i `break-solid.md` opisują ten
  wybór. Nie zmieniano kodu. Commit `708eb40`; review bez istotnych uwag.
- **D4 — implementacja i walidacja zakończone.** Repozytoria przyjmują
  wstrzykiwany `KeyValueStore` i `RepositoryLogger`; domyślnie używają
  AsyncStorage i `console`. Klucze, seedowanie oraz fallback/logowanie przy
  błędach odczytu zachowano. Review commita `b28356c` wykrył pominięcie metody
  `getSetsForWorkoutExercise`; metodę przywrócono i dodano test filtrowania oraz
  kolejności. Po poprawce `tsc --noEmit`, Vitest 26/26, ESLint i
  `git diff --check` przeszły. Poprawka w `f42cc81`; ponowne review
  potwierdziło naprawę bez dalszych uwag.
