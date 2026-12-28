# Backlog myGym — roboczy plan MVP

## Cel

Umożliwić zapisywanie i edytowanie treningów na własnym telefonie, również
bez internetu. Zakładka **Workout** ma ułatwiać dostęp do treningu na dziś,
tworzenie nowego oraz przeglądanie wcześniejszych treningów.

To punkt wyjścia do wspólnej rozmowy, nie zatwierdzona specyfikacja.
[Kontekst produktu](product-context.md) opisuje cele aplikacji, a starsza
[roadmapa](../.github/roadmap.md) zawiera dodatkowe pomysły, ale jej opis stanu
projektu i kolejności prac jest częściowo nieaktualny.

## Co już jest, a czego brakuje

- Historia pokazuje dni treningowe; po wybraniu dnia można otworzyć jego
  szczegóły i edytować istniejące serie.
- Zmiany serii są zapisywane lokalnie z opóźnieniem. Nie oznacza to jeszcze,
  że cały przepływ zapisu jest bezpieczny we wszystkich sytuacjach.
- Zakładka Workout prowadzi obecnie do szczegółów wymagających identyfikatora
  dnia; bez niego nie jest użytecznym punktem startowym.
- Brakuje w interfejsie pełnego przepływu tworzenia treningu, dodawania ćwiczeń
  i zarządzania seriami. Planner jest ekranem „In progress…”.

## Dotychczasowe ustalenia i kierunek

- Nie wprowadzamy statusów „rozpoczęty” ani „zakończony”. Trening można
  uzupełnić lub edytować później; może mieć czas trwania podany przez
  użytkownika.
- Utworzony trening trafia od razu do historii. W przyszłości trening
  zaplanowany ma tam trafić po aktywacji; znaczenie aktywacji wymaga
  doprecyzowania przy pracach nad planerem.
- Nowe ćwiczenie zaczyna się od trzech pustych serii. Niepełne serie można
  zapisać i uzupełnić później.
- Proponowany kierunek Workout: pokazać trening na dziś, a gdy go nie ma —
  zaproponować utworzenie nowego. Przesunięcie w prawo prowadzi do starszych
  treningów, a w lewo do nowszych, aż do tworzenia nowego treningu.
- W przyszłości warto rozważyć zegarek i korelację tętna z seriami. Integracja
  z Huawei Watch GT 6 oraz timer wymagają osobnego sprawdzenia i nie są
  warunkiem pierwszej wersji.
