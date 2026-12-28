# Wyzwania projektu myGym

## 1. Bezpłatne korzystanie z aplikacji na iPhonie

**Status:** otwarte — bez wybranego rozwiązania  
**Data analizy:** 2026-12-20

### Problem i cel

Podczas pracy nad aplikacją korzystamy z Expo Go i serwera deweloperskiego.
Docelowo chcemy wygodnie używać myGym na własnym iPhonie, niezależnie od
uruchomionego komputera, najlepiej bez opłat. Ważna jest też możliwość
korzystania z aplikacji offline na siłowni.

Projekt pozostaje oparty na React Native i Expo; wybór sposobu uruchamiania
nie musi oznaczać przepisywania całej aplikacji.

### Rozważane możliwości

| Możliwość | Koszt | Zalety | Ograniczenia i kwestie do sprawdzenia |
| --- | --- | --- | --- |
| **PWA** — aplikacja webowa dodana do ekranu początkowego | Potencjalnie bezpłatnie, np. z bezpłatnym hostingiem | Własna ikona, bez App Store i cotygodniowego odnawiania; możliwość wykorzystania obecnego projektu | To aplikacja webowa, nie natywna. Trzeba sprawdzić zgodność ekranów z webem, skonfigurować i przetestować działanie offline oraz aktualizacje. |
| **Mac i bezpłatne konto Apple** | Bez opłaty Apple | Możliwość zbudowania i zainstalowania natywnej aplikacji iOS | Wymaga dostępu do Maca i Xcode. Profil wygasa po 7 dniach, po czym aplikację trzeba ponownie zbudować i zainstalować. W przypadku pomocy znajomego trzeba ustalić konfigurację konta i urządzenia. |
| **Windows i AltStore Classic** | Bez opłaty Apple | Instalacja natywnej aplikacji przy użyciu bezpłatnego konta Apple | Wymaga przygotowania pliku aplikacji iOS oraz odnawiania podpisu co 7 dni. Automatyczne odnawianie wymaga odpowiedniej konfiguracji i dostępnego komputera z AltServerem. Sposób budowania pliku bez Maca wymaga sprawdzenia. |
| **Expo Build i płatne konto Apple** | Apple Developer Program: 99 USD rocznie; Expo ma też bezpłatny plan z limitami | Budowanie z Windowsa w chmurze; możliwość instalacji na zarejestrowanym iPhonie bez publikacji w App Store | Opłata roczna; profil dystrybucyjny ma ograniczony okres ważności. Jeśli znajomy ma już płatne konto, można sprawdzić możliwość zarejestrowania telefonu i przygotowania przez niego aplikacji. |
| **App Store** | Apple Developer Program: 99 USD rocznie | Standardowa instalacja i dystrybucja dla innych użytkowników | Publikacja wymaga weryfikacji Apple; nie jest konieczna do własnego użytku. |

Kwoty, limity i zasady mogą się zmienić; warto je ponownie sprawdzić przed wyborem.

### Dane i dalsze kroki

- [ ] Sprawdzić działanie obecnej aplikacji w przeglądarce na iPhonie.
- [ ] Ocenić, czy PWA zapewni wymagane działanie offline i wygodę.
- [ ] Przed używaniem rzeczywistych danych zaplanować ich kopię lub eksport.
- [ ] Sprawdzić przenoszenie danych: nie zakładać, że dane z Expo Go pojawią
      się automatycznie w PWA lub osobnej aplikacji iOS.
- [ ] Wybrać sposób instalacji po sprawdzeniu wariantów.

### Źródła

- [Expo: Progressive web apps](https://docs.expo.dev/guides/progressive-web-apps/)
- [Apple: konta deweloperskie i ograniczenia bezpłatnego konta](https://developer.apple.com/help/account/basics/about-your-developer-account)
- [AltStore: instalacja na Windowsie](https://faq.altstore.io/altstore-classic/how-to-install-altstore-windows)
- [Expo: dystrybucja wewnętrzna](https://docs.expo.dev/build/internal-distribution/)
- [Expo: cennik usług](https://expo.dev/pricing)

## 2. Zegarek, tętno i timer

Po MVP warto sprawdzić, czy da się powiązać pomiary tętna z seriami treningu
i czy timer powinien działać w aplikacji, na zegarku lub niezależnie od
integracji. Możliwości Huawei Watch GT 6 i dostęp do jego danych wymagają
osobnej weryfikacji. Ręczne wpisanie czasu treningu nie zależy od tego tematu.
