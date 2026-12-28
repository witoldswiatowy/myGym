# Dokumentacja myGym

Ten plik jest punktem wejścia do dokumentacji. Każdy rodzaj informacji ma
jedno źródło prawdy; pozostałe pliki powinny do niego odsyłać, zamiast
powielać statusy lub decyzje.

## Mapa dokumentów

| Dokument | Do czego służy |
|---|---|
| [Backlog](backlog.md) | Zadania, priorytety, postęp i kryteria ukończenia. |
| [Kontekst produktu](product-context.md) | Cele, użytkownicy, zakres funkcji i ustalenia produktowe. |
| [Wyzwania](wyzwania.md) | Otwarte tematy wymagające rozeznania lub wyboru. |
| [ADR-y](adr/README.md) | Decyzje architektoniczne i ich uzasadnienie. |
| [README projektu](../README.md) | Konfiguracja, uruchamianie i podstawowe komendy projektu. |
| [Instrukcje Copilota](../.github/copilot-instructions.md) | Wspólne zasady pracy asystenta. |

Tryby pracy: [Mentor](../.github/agents/mentor.agent.md) pomaga w nauce,
a [Delivery Partner](../.github/agents/delivery-partner.agent.md) wdraża
uzgodnione zmiany. Do przejścia jednego zadania z Mentorem służy
[prompt mentor-task](../.github/prompts/mentor-task.prompt.md).

Raport z przeglądu kodu nie jest osobną listą zadań. Po sprawdzeniu uwag
w aktualnym kodzie przenieś nadal zasadne pozycje do backlogu. Rozliczonego
raportu nie trzeba utrzymywać w bieżących plikach — jeśli został
zacommitowany, pozostaje dostępny w historii Git.

## Zasady aktualizacji

| Gdy… | Aktualizuj… |
|---|---|
| Kończysz zadanie lub zmieniasz jego zakres | Backlog: status, wynik i kryterium ukończenia. |
| Znajdujesz nowy błąd lub dług techniczny | Backlog: nowa pozycja z ID, priorytetem, źródłem i kryterium ukończenia. |
| Ustalasz zachowanie produktu | Kontekst produktu; zadanie wdrożeniowe pozostaje w backlogu. |
| Wybierasz rozwiązanie architektoniczne | ADR oraz jego indeks; po wdrożeniu zmień status propozycji na zaakceptowany. |
| Rozstrzygasz otwarte wyzwanie | Wyzwania oraz właściwy ADR, kontekst produktu lub backlog. |
| Zmieniasz sposób uruchomienia lub testowania projektu | README projektu. |
| Zmieniasz zasady pracy asystenta | Instrukcje Copilota lub właściwy plik agenta. |

Dokumentację bezpośrednio powiązaną ze zmianą kodu aktualizuj w ramach tego
samego zadania. Nie utrzymuj drugiej listy statusów poza backlogiem.

## Zasady ADR

- Nową, jeszcze nierozstrzygniętą decyzję zapisuj jako ADR „Proponowany”.
  Propozycję można edytować przed akceptacją.
- Po akceptacji decyzji nie zmieniaj jej wstecz. Korekty statusu, relacji,
  linków, nazw i innych niezmieniających decyzji faktów są dozwolone; wpisz
  je z datą w sekcji „Historia zmian”.
- Zmiana zaakceptowanej decyzji wymaga nowego ADR, który wskazuje, co
  zastępuje. Poprzedni ADR zachowuje treść historyczną i otrzymuje odpowiedni
  status.
- ADR-y uzupełniające się pozostają aktywne równocześnie; opisz relację w obu
  dokumentach i w indeksie.
- Decyzje, które zaszły przed przyjęciem tych zasad, można jednorazowo
  uporządkować redakcyjnie. Zachowaj numery i relacje, a zakres porządkowania
  odnotuj w „Historii zmian”.

## Praca nad zadaniem i commity

1. Wybierz pozycję z backlogu i uzgodnij zakres oraz kryteria ukończenia.
2. Sprawdź bieżący kod i powiązane ADR-y; nie zakładaj, że stary opis nadal
   odpowiada implementacji.
3. Wprowadzaj małą, uzgodnioną zmianę. Dopisz do backlogu odkryte zadania,
   zamiast po cichu rozszerzać zakres.
4. Zaktualizuj powiązaną dokumentację, sprawdź zmianę i przedstaw wynik do
   przeglądu.
5. Delivery Partner tworzy commit dopiero po akceptacji użytkownika. Mentor
   prowadzi tryb nauki; użytkownik sam wprowadza i zatwierdza swoje zmiany.

Format commitów: `B-001: krótki opis`, gdzie `B-001` jest ID zadania
z backlogu. Gdy jedno zadanie wymaga kilku commitów, używaj tego samego ID
w każdym z nich. Nie zmieniaj wiadomości historycznych.
