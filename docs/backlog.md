# Backlog myGym

## Cel MVP i etapy

Zastąpić Excela na siłowni: przez **dwa tygodnie** rejestrować i edytować
treningi w myGym na własnym telefonie, również bez internetu, bez konieczności
wracania do arkusza. [Kontekst produktu](product-context.md) opisuje ustalone
zachowanie aplikacji.

1. **Fundament:** bezpieczny zapis serii i działanie na telefonie.
2. **MVP:** pełny przepływ treningu od utworzenia do edycji w historii,
   dwutygodniowa próba na siłowni i aktualizacja priorytetów na jej podstawie.
3. **Stabilizacja i rozwój:** porządki, podsumowania i progres; później planer
   i zaawansowana analityka.

Sekcje określają kolejność pracy, nie terminy. `[ ]` oznacza otwartą pozycję,
`[x]` — ukończoną. ID pozostaje to samo nawet po przesunięciu zadania do innej
sekcji. Źródła historyczne: **roadmapa** (`c9a5b27`), **review final** i
**review 3** (`d252965`). Oznaczenia C/W/S/N w backlogu odnoszą się do review
final. Nie wracają do kolejki: S2 (wspólne etykiety typów serii), S8
(przeniesione słowniki ćwiczeń), W7 (usunięte `any` w hooku treningu) ani
postulat usunięcia rzekomo pustego hooka z roadmapy 0.2. Katalog szablonu
`app-example/` jest ignorowany przez Git; B-016 obejmuje pozostały problem
z komendą resetowania.

## Teraz

- [ ] **B-002 — Zachowaj część ułamkową ciężaru.**
  Priorytet: MVP. Źródło: review C1; roadmapa 1.6.
  Gotowe, gdy `72,5` i `72.5` po ponownym otwarciu dają wartość `72,5`,
  `0` nie znika, a błędny wpis nie zapisuje obciętej liczby ani nie nadpisuje
  poprawnej wartości.
- [ ] **B-003 — Zapisuj serie bez utraty danych i bez pustych rekordów.**
  Priorytet: MVP. Źródło: review C4, W2; roadmapa 0.1 i 1.6.
  Gotowe, gdy pierwsza poprawna wartość jest zachowana po wyjściu i
  ponownym otwarciu treningu, także przy szybkim opuszczeniu ekranu.
  Samo otwarcie treningu nie tworzy rekordów, nowe serie otrzymują trwałe
  ID, a edycja nie usuwa istniejących pól spoza formularza (np. RPE,
  notatki, czasu, dystansu i jego jednostki). Błąd zapisu jest widoczny dla
  użytkownika.

## Następne

### Przed próbą MVP

- [ ] **B-004 — Zrób z zakładki Workout wejście do treningu.**
  Priorytet: MVP. Źródło: review C2–C3; roadmapa 1.1; ustalenia produktowe.
  Gotowe, gdy zakładka bez ID pokazuje trening na dziś albo opcję jego
  utworzenia, a szczegóły pozostają dostępne z historii. Ekran rozróżnia
  ładowanie, brak treningu i błąd odczytu.
- [ ] **B-005 — Twórz trening i edytuj jego dane.**
  Priorytet: MVP. Źródło: roadmapa 0.1, 1.1 i 1.4; ustalenia produktowe.
  Gotowe, gdy bez internetu można utworzyć trening (domyślna data: dziś),
  od razu otworzyć jego szczegóły, zobaczyć go w historii oraz zmienić
  notatkę i ręcznie podany czas. Dane pozostają po ponownym uruchomieniu.
- [ ] **B-006 — Dodawaj ćwiczenia i zarządzaj seriami.**
  Priorytet: MVP. Źródło: review C4; roadmapa 1.2–1.3.
  Gotowe, gdy można wyszukać i dodać ćwiczenie do treningu, zobaczyć trzy
  początkowe puste wiersze, dodać lub usunąć serię, a wynik nadal jest
  poprawny po ponownym otwarciu. Samo wyświetlenie pustych wierszy nie
  powoduje zapisu.
  Przeciąganie serii nie jest warunkiem ukończenia.
- [ ] **B-007 — Odświeżaj historię i bibliotekę ćwiczeń.**
  Priorytet: MVP. Źródło: review W4; roadmapa 2.1.
  Gotowe, gdy po powrocie na ekran widać dane zmienione na innym ekranie,
  bez ponownego uruchamiania aplikacji; ładowanie i błąd nie udają pustej listy.
- [ ] **B-008 — Waliduj dane przy odczycie i chroń istniejący zapis.**
  Priorytet: wysoki. Źródło: review W6; roadmapa 2.4;
  [ADR 0003](adr/0003-offline-first-z-asyncstorage.md).
  Gotowe, gdy poprawne dane nadal się otwierają, brak danych na pierwszym
  starcie jest odróżniony od błędu lub niezgodnego formatu, a uszkodzony zapis
  nie jest po cichu zastępowany danymi startowymi. Ocenić przy tym, czy wspólny
  mechanizm odczytu i inicjalizacji zmniejszy duplikację repozytoriów.
- [ ] **B-009 — Ujednolić polskie etykiety w interfejsie MVP.**
  Priorytet: średni. Źródło: review S1, N4; roadmapa 1.5.
  Gotowe, gdy ekrany MVP używają poprawnych polskich etykiet i komunikatów,
  bez zmiany dwujęzycznego wyszukiwania ćwiczeń ani dodawania biblioteki i18n.
- [ ] **B-010 — Przeprowadź próbę na własnym iPhonie.**
  Priorytet: MVP. Źródło: roadmapa, faza próby;
  [wyzwania](wyzwania.md#1-bezpłatne-korzystanie-z-aplikacji-na-iphonie).
  Gotowe, gdy wybrany wariant uruchomienia pozwala korzystać z myGym offline
  bez serwera deweloperskiego, sprawdzono ponowny odczyt i sposób zabezpieczenia
  danych, a po dwóch tygodniach używania wnioski z próby są w backlogu.

### Stabilizacja i porządki

- [ ] **B-011 — Uporządkuj menu, style i nagłówki ekranów.**
  Priorytet: średni. Źródło: review C5, W5, S3–S5; roadmapa 0.2, 2.2–2.3.
  Podział katalogów: [ADR 0011](adr/0011-struktura-projektu-i-nazewnictwo.md).
  Gotowe, gdy menu zachowuje funkcje bez pustego ekranu, pliki stylów nie
  trafiają do tras Expo Router, a wspólny nagłówek korzysta z tokenów,
  respektuje bezpieczny obszar ekranu i nie dubluje tytułu treningu.
  Wspólne kolory i odstępy mają jedno źródło.
- [ ] **B-012 — Ujednolić nazewnictwo plików kodu.**
  Priorytet: niski. Źródło: review N3;
  [konwencja kebab-case w ADR 0011](adr/0011-struktura-projektu-i-nazewnictwo.md).
  Gotowe, gdy nazwy plików kodu, w tym modeli i współdzielonego ekranu,
  są w kebab-case z zachowaniem nazw wymaganych przez Expo Router. Importy
  mają poprawną pisownię, a nazwy typów i komponentów pozostają bez zmian.
- [ ] **B-013 — Zweryfikuj przewijanie biblioteki ćwiczeń.**
  Priorytet: średni. Źródło: review W3.
  Gotowe, gdy na telefonie sprawdzono układ i wirtualizację przy większej
  liście, a ewentualna zmiana zachowuje przewijanie i sortowanie. Samo
  zagnieżdżenie list o różnych osiach nie rozstrzyga problemu.
- [ ] **B-014 — Uporządkuj lokalny dług w formularzach i danych.**
  Priorytet: niski. Źródło: review W1 (pozostały typ celu modala), S6–S7,
  N6–N7.
  Gotowe, gdy rozliczono powtórzenia w selektorach i typ celu modala,
  usunięto zbędne komentarze i logowanie sukcesu, ustalono konwencję
  eksportów oraz poprawiono przykładowe indeksy serii bez zmieniania danych
  użytkownika. Niezasadne refaktory można odłożyć z uzasadnieniem.
- [ ] **B-015 — Pokazuj błędy i stany ładowania.**
  Priorytet: średni. Źródło: review N5; roadmapa 2.6.
  Gotowe, gdy pozostałe ekrany odróżniają ładowanie, brak danych i błąd,
  a nieoczekiwany błąd renderowania ma czytelny ekran awaryjny.
- [ ] **B-016 — Uzupełnij testy i uporządkuj uruchamianie projektu.**
  Priorytet: średni. Źródło: review N1–N2 i rekomendacja testów; roadmapa 2.5.
  Zasady testów jednostkowych: [ADR 0012](adr/0012-testy-jednostkowe-w-vitest.md).
  Gotowe, gdy usunięto nieprzydatną komendę resetowania szablonu,
  opisano działające polecenia, odtwarzalnie określono wersje narzędzi
  testowych i sprawdzono istotne zachowanie debounce zapisu. Testy
  wyszukiwania i mappera już istnieją w Vitest; nie trzeba ich tworzyć od nowa.

## Później

- [ ] **B-017 — Uzupełnij zarządzanie biblioteką ćwiczeń.**
  Priorytet: do ustalenia. Źródło: roadmapa, zakres MVP i punkt 3.4.
  Gotowe, gdy można edytować ćwiczenie i wycofać je z bieżącego wyboru
  zgodnie z ustaloną regułą, bez zrywania odwołań w historii.
- [ ] **B-018 — Dodaj podsumowania i podstawową analizę progresu.**
  Priorytet: po MVP. Źródło: roadmapa 3.1–3.3 i faza 4.
  Gotowe, gdy użytkownik widzi tygodniowe podsumowania, wpisy masy ciała
  i podstawowy progres ćwiczeń, a do obliczeń z serii trafiają tylko pełne
  serie. Wykresy długoterminowe i estymacja 1RM to osobne rozszerzenia.
- [ ] **B-019 — Dodaj planer i szablony treningów.**
  Priorytet: po MVP. Źródło: roadmapa, faza 4; ustalenia produktowe.
  Gotowe, gdy można utworzyć plan i rozpocząć trening na jego podstawie,
  a zmiana planu nie zmienia historii wykonanego treningu.
- [ ] **B-020 — Dodaj zaawansowane metryki treningu.**
  Priorytet: po MVP. Źródło: roadmapa, faza 4; kontekst produktu.
  Gotowe, gdy można opcjonalnie rejestrować RIR/RPE i analizować objętość
  według udziału mięśni, bez narzucania nowych pól początkującym.
- [ ] **B-021 — Dodaj kopię danych i eksport.**
  Priorytet: do ustalenia; potrzeba ochrony danych przed próbą: B-010.
  Źródło: roadmapa, faza 4;
  [ADR 0009](adr/0009-offline-first-i-przyszly-backend.md).
  Gotowe, gdy sprawdzono utworzenie i odtworzenie kopii lokalnej, a eksport
  CSV umożliwia analizę w arkuszu. Synchronizacja nie jest częścią kopii.

## Decyzje do podjęcia

- **B-003 / B-008:** strategia trwałych ID dla nowych rekordów, obsługa
  starszych ID oraz zasady walidacji i migracji bez utraty danych.
- **B-004 / B-005:** układ tras Workout oraz ewentualne gesty przechodzenia
  między treningami. Gesty nie są warunkiem pierwszej wersji.
- **B-017:** czy edycja i wycofywanie ćwiczeń są konieczne do próby MVP;
  porównać archiwizację z usuwaniem z uwzględnieniem historii.
- **B-018 / B-020:** co oznacza pełna seria dla różnych ćwiczeń (np. ciężar,
  ciężar ciała, czas) i jak liczyć udział poszczególnych mięśni.
- **B-019:** relacja planu i wykonanego treningu, znaczenie aktywacji oraz
  kopia a referencja do szablonu. Rozstrzygnąć przed wdrożeniem planera,
  odnosząc się do [ADR 0005](adr/0005-relacyjny-model-danych.md).
- **Po próbie MVP:** zmiana warstwy zapisu (np. SQLite) lub wprowadzenie
  wspólnego stanu, jeśli pokaże to rzeczywisty problem. Rozważyć także
  zmianę kolejności serii i osobne zadania na wykresy oraz estymację 1RM.
  [Zegarek i timer](wyzwania.md#2-zegarek-tętno-i-timer) pozostają tematami
  do zbadania, nie wymaganiami MVP.

## Ukończone

- [x] **B-001 — Uporządkuj dokumentację i pracę agentów.**
  Priorytet: wysoki. Źródło: przegląd dokumentacji.
  Gotowe, gdy przewodnik wskazuje jedno miejsce z zadaniami, potrzebne
  pozycje ze starych raportów są rozliczone, agenci korzystają z backlogu,
  ADR-y mają spójne statusy i powiązania, a README projektu opisuje myGym.
  Wynik: [przewodnik po dokumentacji](README.md) i nowy
  [README projektu](../README.md) prowadzą do backlogu.
