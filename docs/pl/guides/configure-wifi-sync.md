# Konfiguracja synchronizacji przez sieć Wi-Fi pasieki

!!! danger "Zgodność urządzenia"
    Ta funkcja jest obsługiwana tylko przez urządzenia wyprodukowane po sierpniu 2026 r. Starsze urządzenia również mogą ją otrzymać, ale wymagają aktualizacji w fabryce. Obecnie nie ma poprawki do samodzielnej instalacji.

Ta procedura pozwala urządzeniu automatycznie przesyłać dane do aplikacji przez sieć Wi-Fi z dostępem do Internetu w pasiece. Po konfiguracji telefon może znajdować się wszędzie tam, gdzie ma dostęp do Internetu, a urządzenie nie potrzebuje własnej karty SIM.

!!! danger "Funkcja dodatkowa: nie używaj jej jako jedynego kanału"
    Synchronizacja zależy od zewnętrznej usługi pośredniczącej. Przy większym obciążeniu lub po przekroczeniu bezpłatnego transferu usługa może być tymczasowo niestabilna, ograniczona albo płatna. Nie polegaj na niej jako jedynym głównym kanale. Zachowaj możliwość odbioru danych przez GSM, Bluetooth, bezpośrednie Wi-Fi z urządzeniem lub microSD.

!!! note "Przed rozpoczęciem"
    - Urządzenie musi być już dodane do aplikacji BeeApiary.
    - Aplikacja musi co najmniej raz odebrać dane urządzenia [przez SMS](configure-gsm.md) albo zsynchronizować się [przez BLE](configure-bluetooth-sync.md).
    - Telefon musi mieć dostęp do Internetu podczas rejestracji.
    - W pobliżu urządzenia musi być dostępna sieć Wi-Fi 2,4 GHz z Internetem. Przygotuj jej nazwę (SSID) i hasło.

## Zarejestruj urządzenie w aplikacji

W tej części połączenie z samym urządzeniem nie jest potrzebne.

1. Otwórz menu główne i wybierz **Rejestracja w chmurze**.

    ![Rejestracja w chmurze w menu głównym BeeApiary](../../assets/en/app/main-menu/app-main-menu.png){ .doc-screenshot }

2. W polu **Urządzenia** wybierz urządzenie i naciśnij **Dodaj**.

    Jeśli konto w chmurze jeszcze nie istnieje, aplikacja utworzy je podczas rejestracji pierwszego urządzenia.

    ![Wybór istniejącego urządzenia](../../assets/en/guides/configure-wifi-sync/select-existing-device.jpg){ .doc-screenshot }

3. Sprawdź, czy urządzenie zniknęło z listy dodawania i pojawiło się wśród zarejestrowanych.

    ![Wynik rejestracji urządzenia](../../assets/en/guides/configure-wifi-sync/cloud-registration-result.jpg){ .doc-screenshot }

    Po pomyślnej rejestracji aplikacja pokazuje:

    - stan **Rejestracja w chmurze — zarejestrowano**;
    - Cloud ID tej rejestracji;
    - numer na liście **Zarejestrowane urządzenia**;
    - kod odzyskiwania dostępu do rejestracji.

    Usługa tworzy też klucze potrzebne do dalszej komunikacji z urządzeniem. **Synchronizuj urządzenia ręcznie** nie jest potrzebne do zwykłej konfiguracji początkowej.

### Usuwanie konta w chmurze

Aby usunąć konto, naciśnij **Usuń konto** i potwierdź. Konto i dane rejestracyjne wszystkich powiązanych urządzeń zostaną usunięte. Urządzenia i pomiary w aplikacji pozostaną.

![Potwierdzenie usunięcia konta w chmurze](../../assets/en/guides/configure-wifi-sync/delete-account-confirmation.jpg){ .doc-screenshot .cloud-delete-confirmation }

Po potwierdzeniu przez serwer pojawi się stan **nie zarejestrowano**. Jeśli aplikacja poda czas oczekiwania, poczekaj do jego końca przed ponowną rejestracją.

![Stan po usunięciu konta w chmurze](../../assets/en/guides/configure-wifi-sync/cloud-account-deleted.jpg){ .doc-screenshot }

Po utworzeniu nowego konta przekaż jego ustawienia do urządzenia zgodnie z poniższym opisem.

## Ustaw sieć pasieki

!!! warning "Wi-Fi urządzenia: tylko 2,4 GHz"
    Wagi BeeApiary obsługują Wi-Fi wyłącznie w paśmie 2,4 GHz. Wybierz SSID sieci 2,4 GHz: wagi nie połączą się z siecią działającą tylko w 5 GHz. Jeśli router używa jednego SSID dla obu pasm, 2,4 GHz musi być włączone; nie trzeba wyłączać 5 GHz ani tworzyć osobnej nazwy. Ograniczenie dotyczy wag; zdalny telefon może korzystać z dowolnego dostępnego połączenia internetowego.

4. W sekcji **Sieć Wi-Fi urządzenia** wpisz nazwę (SSID) i hasło sieci 2,4 GHz dostępnej obok urządzenia, a następnie naciśnij **Zapisz**. Nie używaj SSID sieci wyłącznie 5 GHz.

    ![Wprowadzanie ustawień Wi-Fi pasieki](../../assets/en/guides/configure-wifi-sync/enter-apiary-wifi-settings.jpg){ .doc-screenshot }

5. Po zapisaniu przycisk **Zapisz** znika. Oznacza to, że ustawienia zapisano w aplikacji i przygotowano do przesłania do urządzenia.

    ![Zapisane ustawienia Wi-Fi w aplikacji](../../assets/en/guides/configure-wifi-sync/saved-apiary-wifi-settings.jpg){ .doc-screenshot }

    Po zmianie nazwy sieci lub hasła przycisk pojawi się ponownie. Naciśnij go, aby zapisać nowe wartości.

6. Naciśnij strzałkę wstecz. Aplikacja poinformuje, że rejestrację zapisano, ale ustawienia trzeba jeszcze zapisać w urządzeniu.

    ![Ustawienia gotowe do przesłania do urządzenia](../../assets/en/guides/configure-wifi-sync/settings-ready-for-device.jpg){ .doc-screenshot }

## Prześlij ustawienia do urządzenia

7. [Połącz telefon z punktem dostępowym urządzenia](../quick-start/local-wifi.md): aktywuj lub uruchom ponownie urządzenie kluczem magnetycznym, połącz się z **apiary_net** i sprawdź, czy otwiera się strona główna jego interfejsu internetowego.
8. Nie rozłączając **apiary_net**, wróć do aplikacji BeeApiary.
9. Gdy aplikacja zapyta o pobranie archiwum pobliskiego urządzenia, naciśnij **Tak** i poczekaj na koniec pobierania.

    ![Pytanie o pobranie archiwum pobliskiego urządzenia](../../assets/en/guides/download-archive/nearby-device-archive-prompt.jpg){ .doc-screenshot }

10. W oknie sposobu przesyłania danych wybierz **Wi-Fi przez chmurę** i naciśnij **Tak**, aby zapisać ustawienia w urządzeniu.

    ![Wybór Wi-Fi przez chmurę](../../assets/en/guides/configure-wifi-sync/transfer-cloud-settings-prompt.jpg){ .doc-screenshot }

    Pierwsze trzy opcje wykluczają się wzajemnie: wybierz jeden sposób główny.

    - **Wi-Fi przez chmurę** — wagi wysyłają pomiary do chmury przez Wi-Fi pasieki.
    - **GPRS przez chmurę** — wagi wysyłają pomiary do chmury przez Internet mobilny karty SIM.
    - **SMS** — wagi wysyłają pomiary w wiadomościach SMS przez sieć komórkową, bez Internetu mobilnego.

    !!! warning "Uwaga — SMS na iPhonie"
        Automatyczna synchronizacja pomiarów BeeApiary przez SMS na iPhonie nie jest obsługiwana.

    **Bluetooth (BLE)** można osobno dodać do każdego z trzech głównych sposobów. Telefon skanuje i wyszukuje wagi, a wagi oczekują połączenia. Może to zwiększyć zużycie energii i skrócić czas pracy wag na baterii.

    Po wybraniu Bluetooth wraz ze sposobem głównym i naciśnięciu **Tak** pojawi się ostrzeżenie. Naciśnij **Tak**, aby potwierdzić połączenie metod, lub **Nie**, aby wrócić do wyboru i pozostawić tylko Wi-Fi.

    ![Ostrzeżenie o zużyciu energii przy połączeniu Bluetooth z inną metodą](../../assets/en/guides/configure-wifi-sync/wifi-bluetooth-energy-warning.jpg){ .doc-screenshot }

11. Po pomyślnym zapisie aplikacja informuje, że ustawienia urządzenia zapisano i należy je ponownie uruchomić, aby zastosować zmiany.

    ![Potwierdzenie zapisu ustawień urządzenia](../../assets/en/guides/configure-wifi-sync/cloud-settings-transfer-success.jpg){ .doc-screenshot }

12. Odłącz telefon od **apiary_net**.
13. Aby od razu zastosować ustawienia, [uruchom urządzenie ponownie kluczem magnetycznym](../guides/set-up-device.md#activation-reset). Możesz też bez restartu poczekać na następny zaplanowany cykl godzinowy.

Gotowe: w następnym cyklu urządzenie połączy się ze wskazaną siecią Wi-Fi i zacznie automatycznie przesyłać dane do aplikacji.

!!! note "Opcjonalna kontrola lokalna"
    Dodatkowe czynności zwykle nie są potrzebne. W razie potrzeby [sprawdź zapisane ustawienia synchronizacji w interfejsie internetowym urządzenia](verify-wifi-sync-settings.md), nie zmieniając innych parametrów.

Zasadę działania i warunki przechowywania danych opisano w [Połączeniu Wi-Fi urządzenia](../system/local-wifi.md#apiary-wifi-routing).
