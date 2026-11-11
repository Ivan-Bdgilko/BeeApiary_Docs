# Synchronisierung über das WLAN des Bienenstands einrichten

!!! danger "Gerätekompatibilität"
    Diese Funktion wird nur von Geräten unterstützt, die nach August 2026 hergestellt wurden. Ältere Geräte können sie ebenfalls erhalten, benötigen dafür aber eine Aktualisierung im Werk. Ein selbst installierbarer Patch ist derzeit nicht verfügbar.

Mit dieser Anleitung sendet das Gerät Daten automatisch über ein WLAN mit Internetzugang am Bienenstand an die App. Nach der Einrichtung kann sich das Telefon überall mit Internetzugang befinden; eine eigene SIM-Karte im Gerät ist nicht erforderlich.

!!! danger "Zusatzfunktion: nicht als einzigen Kanal verwenden"
    Diese Synchronisierung hängt von einem externen Weiterleitungsdienst ab. Bei steigender Last oder nach Überschreiten des kostenlosen Datenvolumens kann der Dienst vorübergehend instabil, eingeschränkt oder kostenpflichtig werden. Verlassen Sie sich nicht ausschließlich auf ihn. Halten Sie den Datenabruf über GSM, Bluetooth, eine direkte WLAN-Verbindung zum Gerät oder microSD weiterhin bereit.

!!! note "Vorbereitungen"
    - Das Gerät muss bereits zur BeeApiary-App hinzugefügt sein.
    - Die App muss mindestens einmal Daten dieses Geräts [per SMS](configure-gsm.md) empfangen oder [über BLE](configure-bluetooth-sync.md) synchronisiert haben.
    - Das Telefon benötigt während der Registrierung Internetzugang.
    - In der Nähe des Geräts muss ein 2,4-GHz-WLAN mit Internetzugang verfügbar sein. Halten Sie dessen Namen (SSID) und Passwort bereit.

## Gerät in der App registrieren

Für diesen Teil ist keine Verbindung zum Gerät selbst erforderlich.

1. Öffnen Sie das Hauptmenü der App und wählen Sie **Cloud-Registrierung**.

    ![Cloud-Registrierung im Hauptmenü der BeeApiary-App](../../assets/de/app/main-menu/app-main-menu.png){ .doc-screenshot }

2. Wählen Sie unter **Geräte** das gewünschte Gerät und tippen Sie auf **Hinzufügen**.

    Falls noch kein Cloud-Konto existiert, erstellt die App es bei der Registrierung des ersten Geräts.

    ![Auswahl eines vorhandenen Geräts für die Registrierung](../../assets/de/guides/configure-wifi-sync/select-existing-device.jpg){ .doc-screenshot }

3. Prüfen Sie, ob das Gerät aus der Auswahlliste verschwunden ist und unter den registrierten Geräten erscheint.

    ![Ergebnis der Geräteregistrierung](../../assets/de/guides/configure-wifi-sync/cloud-registration-result.jpg){ .doc-screenshot }

    Nach erfolgreicher Registrierung zeigt die App:

    - den Status **Cloud-Registrierung — registriert**;
    - die Cloud ID dieser Registrierung;
    - die Nummer unter **Registrierte Geräte**;
    - den Wiederherstellungscode für den Zugriff auf die Registrierung.

    Der Dienst erstellt auch die Schlüssel für die spätere Kommunikation mit dem Gerät. **Geräte manuell synchronisieren** ist für die normale Ersteinrichtung nicht nötig.

### Cloud-Konto löschen

Tippen Sie zum Löschen des Cloud-Kontos auf **Konto löschen** und bestätigen Sie. Das Konto und die Registrierungsdaten aller verknüpften Geräte werden gelöscht. Geräte und Messungen in der App bleiben erhalten.

![Bestätigung zum Löschen des Cloud-Kontos](../../assets/de/guides/configure-wifi-sync/delete-account-confirmation.jpg){ .doc-screenshot .cloud-delete-confirmation }

Nach der Bestätigung durch den Server erscheint der Status **nicht registriert**. Falls die App eine Wartezeit meldet, warten Sie vor einer erneuten Registrierung deren Ende ab.

![Status nach dem Löschen des Cloud-Kontos](../../assets/de/guides/configure-wifi-sync/cloud-account-deleted.jpg){ .doc-screenshot }

Übertragen Sie nach dem Erstellen eines neuen Kontos dessen Einstellungen wie unten beschrieben auf das Gerät.

## Netzwerk des Bienenstands festlegen

!!! warning "Geräte-WLAN: nur 2,4 GHz"
    BeeApiary-Bienenstockwaagen unterstützen WLAN ausschließlich auf 2,4 GHz. Wählen Sie eine 2,4-GHz-SSID: Mit einem reinen 5-GHz-Netz können sich die Waagen nicht verbinden. Verwendet der Router eine SSID für beide Bänder, muss 2,4 GHz aktiviert sein; 5 GHz muss nicht ausgeschaltet und kein separater Netzwerkname erstellt werden. Diese Einschränkung gilt für die Waagen; das entfernte Telefon kann jede verfügbare Internetverbindung nutzen.

4. Geben Sie unter **Wi-Fi-Netzwerk des Geräts** Namen (SSID) und Passwort des am Gerät verfügbaren 2,4-GHz-WLANs ein und tippen Sie auf **Speichern**. Verwenden Sie keine SSID eines reinen 5-GHz-Netzes.

    ![Eingabe der WLAN-Einstellungen des Bienenstands](../../assets/de/guides/configure-wifi-sync/enter-apiary-wifi-settings.jpg){ .doc-screenshot }

5. Nach dem Speichern verschwindet **Speichern**. Die Einstellungen sind in der App gespeichert und zur Übertragung an das Gerät vorbereitet.

    ![Gespeicherte WLAN-Einstellungen in der App](../../assets/de/guides/configure-wifi-sync/saved-apiary-wifi-settings.jpg){ .doc-screenshot }

    Wenn Sie Netzwerkname oder Passwort ändern, erscheint die Schaltfläche erneut. Tippen Sie darauf, um die neuen Werte zu speichern.

6. Tippen Sie auf den Zurück-Pfeil. Die App meldet, dass die Registrierung gespeichert wurde, die Einstellungen aber noch auf das Gerät geschrieben werden müssen.

    ![Einstellungen zur Übertragung an das Gerät bereit](../../assets/de/guides/configure-wifi-sync/settings-ready-for-device.jpg){ .doc-screenshot }

## Einstellungen auf das Gerät übertragen

7. [Verbinden Sie das Telefon mit dem Zugangspunkt des Geräts](../quick-start/local-wifi.md): Aktivieren oder starten Sie das Gerät mit dem Magnetschlüssel neu, verbinden Sie sich mit **apiary_net** und prüfen Sie, ob sich die Startseite der Geräte-Weboberfläche öffnet.
8. Kehren Sie zur BeeApiary-App zurück, ohne **apiary_net** zu trennen.
9. Wenn die App nach dem Herunterladen des Archivs eines Geräts in der Nähe fragt, tippen Sie auf **Ja** und warten Sie, bis der Download abgeschlossen ist.

    ![Abfrage zum Herunterladen des Archivs eines Geräts in der Nähe](../../assets/de/guides/download-archive/nearby-device-archive-prompt.jpg){ .doc-screenshot }

10. Wählen Sie im Dialog zur Datenübertragung **WLAN über die Cloud** und tippen Sie auf **Ja**, um die Einstellungen auf das Gerät zu schreiben.

    ![Auswahl von WLAN über die Cloud als Übertragungsart](../../assets/de/guides/configure-wifi-sync/transfer-cloud-settings-prompt.jpg){ .doc-screenshot }

    Die ersten drei Optionen schließen sich gegenseitig aus: Wählen Sie eine Hauptmethode.

    - **WLAN über die Cloud** — die Waagen senden Messungen über das WLAN des Bienenstands an die Cloud.
    - **GPRS über die Cloud** — die Waagen senden Messungen über das mobile Internet der SIM-Karte an die Cloud.
    - **SMS** — die Waagen senden Messungen als SMS über das Mobilfunknetz, ohne mobiles Internet.

    !!! warning "Achtung — SMS auf dem iPhone"
        Die automatische Synchronisierung von BeeApiary-Messungen per SMS auf dem iPhone wird nicht unterstützt.

    **Bluetooth (BLE)** kann unabhängig zu jeder der drei Hauptmethoden hinzugefügt werden. Das Telefon sucht dabei nach den Waagen, während diese auf eine Verbindung warten. Dadurch kann der Energieverbrauch steigen und die Batterielaufzeit der Waagen sinken.

    Wenn Sie Bluetooth zusammen mit einer Hauptmethode auswählen und auf **Ja** tippen, erscheint eine Warnung. Tippen Sie auf **Ja**, um die Kombination zu bestätigen, oder auf **Nein**, um zur Auswahl zurückzukehren und nur WLAN zu belassen.

    ![Warnung zum Energieverbrauch bei Bluetooth mit einer weiteren Synchronisierungsmethode](../../assets/de/guides/configure-wifi-sync/wifi-bluetooth-energy-warning.jpg){ .doc-screenshot }

11. Nach erfolgreichem Schreiben meldet die App, dass die Geräteeinstellungen gespeichert wurden und das Gerät zum Anwenden neu gestartet werden soll.

    ![Meldung über erfolgreich gespeicherte Geräteeinstellungen](../../assets/de/guides/configure-wifi-sync/cloud-settings-transfer-success.jpg){ .doc-screenshot }

12. Trennen Sie das Telefon von **apiary_net**.
13. Um die Einstellungen sofort anzuwenden, [starten Sie das Gerät mit dem Magnetschlüssel neu](../guides/set-up-device.md#activation-reset). Alternativ warten Sie ohne Neustart auf den nächsten geplanten stündlichen Zyklus.

Fertig: Im nächsten Zyklus verbindet sich das Gerät mit dem angegebenen WLAN und sendet automatisch Daten an die App.

!!! note "Optionale lokale Überprüfung"
    Normalerweise sind keine weiteren Schritte nötig. Bei Bedarf können Sie [die gespeicherten Synchronisierungseinstellungen in der Geräte-Weboberfläche prüfen](verify-wifi-sync-settings.md), ohne andere Einstellungen zu ändern.

Funktionsweise und Bedingungen der Datenspeicherung stehen unter [WLAN-Verbindung des Geräts](../system/local-wifi.md#apiary-wifi-routing).
