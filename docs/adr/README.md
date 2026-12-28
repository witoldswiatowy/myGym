# Architecture Decision Records (ADR)

Ten katalog zawiera **Architecture Decision Records** — krótkie dokumenty opisujące
istotne decyzje architektoniczne podjęte w projekcie myGym wraz z ich kontekstem
i konsekwencjami.

## Po co ADR-y?

> Tło dla osoby z ekosystemu OOP/Java: ADR to odpowiednik „decyzji projektowej”
> zapisanej na trwałe — zamiast trzymać uzasadnienia w głowie albo w komentarzach,
> spisujemy je raz, w jednym miejscu. Dzięki temu po miesiącach wiadomo *dlaczego*
> coś wygląda tak, a nie inaczej.

Każdy ADR odpowiada na trzy pytania:

1. **Kontekst** — jaki problem / jaka sytuacja wymusza decyzję?
2. **Decyzja** — co konkretnie wybieramy?
3. **Konsekwencje** — co na tym zyskujemy i co tracimy?

## Format i status

- Plik na decyzję, numerowany rosnąco: `NNNN-krotki-tytul.md`.
- `Proponowany` to edytowalny szkic. Po akceptacji decyzji ustaw status
  `Zaakceptowany` w pliku i w indeksie. Stan wdrożenia śledź w backlogu.
- Zaakceptowana decyzja może być **tymczasowa**. Opisz, co jest tymczasowe
  i kiedy wrócić do oceny; nie wprowadzaj osobnego statusu.
- Zaakceptowanej decyzji nie zmieniaj wstecz. Można poprawić linki, nazwy
  i inne szczegóły, które nie zmieniają decyzji, oraz zaktualizować status
  i relacje. Dodaj datę i krótki opis w sekcji „Historia zmian”.
- Zmianę decyzji opisz w nowym ADR-ze. Gdy zostanie zaakceptowany, zachowaj
  treść poprzedniego ADR-a i oznacz go jako `Zastąpiony` z linkiem do nowego.
  Jeśli rezygnujesz z decyzji bez następcy, użyj statusu `Wycofany`.

## Relacje między ADR-ami

- **Zastępuje** — od akceptacji nowego ADR-a to on opisuje obowiązującą
  decyzję. Powinien zachować zasady poprzednika, które nadal obowiązują.
- **Uzupełnia** — nowa decyzja poszerza zakres, nie unieważniając
  wcześniejszej. Obie pozostają zaakceptowane.

Wpisz relację i link w obu ADR-ach oraz w indeksie. Nie nadpisuj dawnych
decyzji tylko po to, żeby dokumenty odzwierciedlały dzisiejszy kod.

## Spis decyzji

| Nr | Tytuł | Status | Relacje |
|----|-------|--------|---------|
| [0001](0001-platforma-expo-i-expo-router.md) | Platforma Expo i routing oparty o pliki (Expo Router) | Zaakceptowany | — |
| [0002](0002-typescript-strict-i-aliasy-sciezek.md) | TypeScript w trybie strict i aliasy ścieżek | Zaakceptowany | — |
| [0003](0003-offline-first-z-asyncstorage.md) | Trwałość offline-first oparta o AsyncStorage | Zaakceptowany | Uzupełniony przez [0009](0009-offline-first-i-przyszly-backend.md) |
| [0004](0004-wzorzec-repository.md) | Izolacja dostępu do danych wzorcem Repository | Zastąpiony | Zastąpiony przez [0010](0010-rozwoj-wzorca-repository.md) |
| [0005](0005-relacyjny-model-danych.md) | Znormalizowany, relacyjny model danych | Zaakceptowany | — |
| [0006](0006-logika-ekranow-w-custom-hookach.md) | Logika ekranów w custom hookach i model formularza | Zaakceptowany | — |
| [0007](0007-struktura-projektu-i-konwencje.md) | Struktura projektu i konwencje kodu | Zastąpiony | Zastąpiony przez [0011](0011-struktura-projektu-i-nazewnictwo.md) |
| [0008](0008-dwujezyczne-wyszukiwanie-cwiczen.md) | Dwujęzyczne, tolerancyjne wyszukiwanie ćwiczeń | Zaakceptowany | — |
| [0009](0009-offline-first-i-przyszly-backend.md) | Offline-first i przygotowanie na przyszły backend | Zaakceptowany | Uzupełnia [0003](0003-offline-first-z-asyncstorage.md) |
| [0010](0010-rozwoj-wzorca-repository.md) | Rozwój wzorca Repository (ADR 0004 v2) | Zaakceptowany (tymczasowy) | Zastępuje [0004](0004-wzorzec-repository.md) |
| [0011](0011-struktura-projektu-i-nazewnictwo.md) | Struktura projektu i nazewnictwo plików | Zaakceptowany | Zastępuje [0007](0007-struktura-projektu-i-konwencje.md) |
| [0012](0012-testy-jednostkowe-w-vitest.md) | Testy jednostkowe w Vitest | Zaakceptowany | — |

## Jak dodać nowy ADR

1. Skopiuj [szablon ADR](0000-szablon.md). Numer `0000` jest zarezerwowany
   dla szablonu i nie wchodzi do spisu decyzji.
2. Nadaj kolejny numer i opisowy tytuł w kebab-case.
3. Dopisz wiersz do tabeli powyżej i powiąż zadanie z backlogu z ADR-em,
   jeśli decyzja dotyczy tego zadania.
