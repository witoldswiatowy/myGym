# ADR 0009: Offline-first i przygotowanie na przyszły backend

- **Status:** Zaakceptowany
- **Data:** 2026-12-20
- **Decydenci:** zespół myGym
- **Uzupełnia:** [ADR 0003](0003-offline-first-z-asyncstorage.md)

## Kontekst

myGym ma pozwalać na korzystanie z aplikacji na siłowni bez niezawodnego
połączenia z internetem. Użytkownik powinien móc zacząć pracę bez konta oraz
tworzyć i edytować treningi także wtedy, gdy sieć jest niedostępna.

W przyszłości backend mógłby umożliwić synchronizację danych między telefonem
i komputerem oraz ich przechowywanie na serwerze. Chcemy rozwijać aplikację
z myślą o tej możliwości, nie budując backendu ani synchronizacji w ramach
tej decyzji.

## Decyzja

- **Podstawowe funkcje działają lokalnie i offline** — w tym tworzenie,
  przeglądanie i edycja treningów oraz lokalny zapis danych. Dotyczy to także
  przyszłej wersji aplikacji z backendem.
- **Konto jest opcjonalne** — do lokalnego korzystania nie jest wymagane.
  Konto jest przewidziane dla przyszłych funkcji internetowych, w tym
  synchronizacji między urządzeniami.
- **Rozdzielamy odpowiedzialności** — interfejs prezentuje dane, logika
  aplikacji realizuje reguły treningowe, a warstwa danych odpowiada za ich
  lokalny odczyt i zapis. Kierunek ten rozwija decyzję o repozytoriach
  ([ADR 0010](0010-rozwoj-wzorca-repository.md)).
- **Logika potrzebna offline pozostaje w aplikacji** — przyszły backend jej
  w całości nie zastępuje. Backend będzie odpowiadał m.in. za konta,
  uwierzytelnianie i autoryzację dostępu, synchronizację oraz serwerowy zapis
  danych; powinien również weryfikować dane otrzymane od aplikacji.
- **Walidujemy na właściwej granicy** — aplikacja sprawdza dane lokalnie, by
  działać offline i szybko informować o błędach. Backend przed zapisem sprawdza
  dane oraz uprawnienia niezależnie od klienta. Powielamy tylko reguły potrzebne
  w obu miejscach, nie całą logikę interfejsu.
- **Synchronizacja jest przyszłym rozszerzeniem** — lokalna praca nie może
  zależeć od dostępności serwera. Operacje wymagające kontaktu z serwerem,
  np. pierwsze logowanie, wymagają połączenia z internetem.

Docelowy kierunek:

```text
Ekrany → logika aplikacji → lokalny zapis
                                  ↕
                      przyszła synchronizacja
                                  ↕
                       backend i baza serwera
```

W MVP nadal nie zakładamy backendu ani kont, a AsyncStorage pozostaje obecnym
wyborem.
Ten ADR nie zmienia jeszcze sposobu zapisu danych ani nie wdraża nowych funkcji.

## Konsekwencje

### Pozytywne

- Użytkownik może korzystać z podstawowych funkcji bez konta i internetu.
- Oddzielenie warstw ułatwia rozwój lokalny i późniejsze dodanie backendu.
- Synchronizacja może w przyszłości umożliwić dostęp do danych z wielu urządzeń.

### Negatywne / kompromisy

- Synchronizacja wymaga obsługi zmian dokonanych offline, błędów i konfliktów.
- Część reguł może wymagać implementacji zarówno w aplikacji, jak i na
  backendzie, co oznacza konieczność dbania o ich spójność.
- Dane zapisane tylko lokalnie mogą zostać utracone, np. po usunięciu aplikacji
  lub utracie urządzenia.

## Kwestie otwarte

- Kopia, eksport i import danych dla użytkowników bez konta.
- Sposób łączenia istniejących danych lokalnych z kontem oraz rozwiązywania
  konfliktów między urządzeniami.
- Mechanizm synchronizacji, ponawiania operacji i informowania o jej stanie.
- Bezpieczeństwo danych i dostęp lokalny po wcześniejszym zalogowaniu.
- Technologia backendu, baza serwerowa, API i szczegóły kont.
- Ewentualne statystyki korzystania z aplikacji.

## Rozważane alternatywy

- **Wszystkie operacje przez backend** — prostszy centralny zapis, ale brak
  możliwości pracy przy niedostępnym internecie; odrzucone.
- **Tylko dane lokalne bez przyszłego backendu** — prostsze utrzymanie, ale
  bez planowanej synchronizacji między urządzeniami; nie zamykamy tej drogi
  dla osób, które nie chcą korzystać z konta.

## Historia zmian

- 2026-12-28 — wskazano w nagłówku relację z ADR 0003 i zaktualizowano
  odnośnik do decyzji o repozytoriach. Założenia offline-first pozostają bez zmian.
