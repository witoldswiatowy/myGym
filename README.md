# myGym

myGym to aplikacja do zapisywania treningów siłowych, tworzona w React Native
i Expo. Ma zastąpić arkusz na siłowni: podstawowy zapis ma działać bez konta
i internetu, a bardziej zaawansowana analiza ma być opcjonalna.

Projekt jest w budowie. Już teraz możesz przeglądać bibliotekę ćwiczeń,
wyszukiwać po polsku i angielsku oraz dodawać własne ćwiczenia. Żeby
sprawdzić edycję serii, wybierz przykładowy trening w zakładce **History**.
Zmiany są zapisywane lokalnie; aplikacja nie synchronizuje ich między
urządzeniami. Pełny przepływ tworzenia treningu nie jest jeszcze gotowy.

## Uruchomienie lokalne

Użyj aktualnego wydania Node.js 24 LTS i npm. W katalogu projektu wykonaj:

```sh
npm ci
npm start
```

Na telefonie ze zgodną wersją Expo Go zeskanuj kod QR z terminala. To tryb
deweloperski, który korzysta z uruchomionego serwera Expo. Instalacja
niezależna od serwera na iPhonie jest jeszcze [do sprawdzenia](docs/wyzwania.md#1-bezpłatne-korzystanie-z-aplikacji-na-iphonie).

| Komenda | Gdzie uruchamia aplikację |
| --- | --- |
| `npm run web` | W przeglądarce. |
| `npm run android` | Na emulatorze Androida lub podłączonym urządzeniu. |
| `npm run ios` | W symulatorze iOS. Wymaga macOS i Xcode. |

## Sprawdzanie kodu

| Komenda | Co sprawdza |
| --- | --- |
| `npm test` | Testy jednostkowe w Vitest. |
| `npm run lint` | Reguły ESLint. |
| `npx tsc --noEmit` | Typy bez generowania plików JavaScript. |

## Dokumentacja

Zacznij od [przewodnika po dokumentacji](docs/README.md), w którym są zasady
pracy i odnośniki do decyzji architektonicznych. Aktualny plan MVP i kolejne
zadania znajdziesz w [backlogu](docs/backlog.md).
