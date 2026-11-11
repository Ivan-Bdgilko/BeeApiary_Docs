# Configurer la synchronisation par le réseau Wi-Fi du rucher

!!! danger "Compatibilité du dispositif"
    Cette fonction est prise en charge uniquement par les dispositifs fabriqués après août 2026. Les appareils plus anciens peuvent aussi en bénéficier après une mise à jour en usine. Aucun correctif à installer soi-même n’est actuellement disponible.

Cette procédure permet au dispositif de transmettre automatiquement les données à l’application par un réseau Wi-Fi du rucher connecté à Internet. Après configuration, le téléphone peut se trouver partout où Internet est accessible et le dispositif ne nécessite pas sa propre carte SIM.

!!! danger "Fonction complémentaire : ne pas l’utiliser comme seul canal"
    Cette synchronisation dépend d’un service relais externe. Si la charge augmente ou si le trafic gratuit est dépassé, le service peut devenir temporairement instable, limité ou payant. Ne l’utilisez pas comme unique canal principal. Conservez la possibilité de récupérer les données par GSM, Bluetooth, connexion Wi-Fi directe au dispositif ou microSD.

!!! note "Avant de commencer"
    - Le dispositif doit déjà être ajouté à l’application BeeApiary.
    - L’application doit avoir reçu au moins une fois des données de ce dispositif [par SMS](configure-gsm.md) ou s’être synchronisée [par BLE](configure-bluetooth-sync.md).
    - Le téléphone doit disposer d’Internet pendant l’enregistrement.
    - Un réseau Wi-Fi 2,4 GHz connecté à Internet doit être disponible près du dispositif. Préparez son nom (SSID) et son mot de passe.

## Enregistrer le dispositif dans l’application

Pendant cette étape, la connexion au dispositif lui-même n’est pas nécessaire.

1. Ouvrez le menu principal et choisissez **Enregistrement Cloud**.

    ![Enregistrement dans le cloud dans le menu principal BeeApiary](../../assets/en/app/main-menu/app-main-menu.png){ .doc-screenshot }

2. Dans **Dispositifs**, sélectionnez le dispositif voulu et appuyez sur **Ajouter**.

    Si aucun compte cloud n’existe encore, l’application le crée lors de l’enregistrement du premier dispositif.

    ![Sélection d’un dispositif existant](../../assets/en/guides/configure-wifi-sync/select-existing-device.jpg){ .doc-screenshot }

3. Vérifiez que le dispositif disparaît de la liste d’ajout et apparaît parmi les dispositifs enregistrés.

    ![Résultat de l’enregistrement du dispositif](../../assets/en/guides/configure-wifi-sync/cloud-registration-result.jpg){ .doc-screenshot }

    Après l’enregistrement, l’application affiche :

    - l’état **Enregistrement dans le cloud — enregistré** ;
    - le Cloud ID de cet enregistrement ;
    - le numéro dans **Dispositifs enregistrés** ;
    - le code de récupération de l’accès à l’enregistrement.

    Le service génère aussi les clés nécessaires aux échanges ultérieurs. **Synchroniser les appareils manuellement** n’est pas nécessaire pour la configuration initiale habituelle.

### Supprimer le compte cloud

Pour supprimer le compte cloud, appuyez sur **Supprimer le compte** et confirmez. Le compte et les données d’enregistrement de tous les dispositifs associés seront supprimés. Les dispositifs et les mesures restent dans l’application.

![Confirmation de suppression du compte cloud](../../assets/en/guides/configure-wifi-sync/delete-account-confirmation.jpg){ .doc-screenshot .cloud-delete-confirmation }

Après confirmation du serveur, l’état **non enregistré** apparaît. Si l’application indique un délai d’attente, attendez sa fin avant de recommencer l’enregistrement.

![État après suppression du compte cloud](../../assets/en/guides/configure-wifi-sync/cloud-account-deleted.jpg){ .doc-screenshot }

Après création d’un nouveau compte, transférez ses réglages au dispositif comme indiqué ci-dessous.

## Définir le réseau du rucher

!!! warning "Wi-Fi du dispositif : 2,4 GHz uniquement"
    Les balances BeeApiary prennent en charge uniquement le Wi-Fi 2,4 GHz. Choisissez un SSID 2,4 GHz : elles ne peuvent pas se connecter à un réseau uniquement 5 GHz. Si le routeur utilise un SSID pour les deux bandes, le 2,4 GHz doit être activé ; il n’est pas nécessaire de désactiver le 5 GHz ni de créer un nom distinct. Cette limite concerne les balances ; le téléphone distant peut utiliser toute connexion Internet disponible.

4. Dans **Réseau Wi-Fi de l’appareil**, saisissez le nom (SSID) et le mot de passe du réseau 2,4 GHz disponible près du dispositif, puis appuyez sur **Enregistrer**. N’utilisez pas un SSID uniquement 5 GHz.

    ![Saisie des paramètres Wi-Fi du rucher](../../assets/en/guides/configure-wifi-sync/enter-apiary-wifi-settings.jpg){ .doc-screenshot }

5. Après l’enregistrement, le bouton **Enregistrer** disparaît. Les réglages sont enregistrés dans l’application et prêts à être transférés.

    ![Paramètres Wi-Fi enregistrés dans l’application](../../assets/en/guides/configure-wifi-sync/saved-apiary-wifi-settings.jpg){ .doc-screenshot }

    Si vous modifiez le nom du réseau ou le mot de passe, le bouton réapparaît. Appuyez dessus pour enregistrer les nouvelles valeurs.

6. Appuyez sur la flèche de retour. L’application indique que l’enregistrement est sauvegardé, mais que les réglages doivent encore être écrits sur le dispositif.

    ![Réglages prêts à être transférés au dispositif](../../assets/en/guides/configure-wifi-sync/settings-ready-for-device.jpg){ .doc-screenshot }

## Transférer les réglages au dispositif

7. [Connectez le téléphone au point d’accès du dispositif](../quick-start/local-wifi.md) : activez ou redémarrez le dispositif avec la clé magnétique, connectez-vous à **apiary_net** et vérifiez que la page d’accueil de son interface web s’ouvre.
8. Sans vous déconnecter de **apiary_net**, revenez à BeeApiary.
9. Lorsque l’application propose de télécharger l’archive du dispositif proche, appuyez sur **Oui** et attendez la fin du téléchargement.

    ![Demande de téléchargement de l’archive du dispositif proche](../../assets/en/guides/download-archive/nearby-device-archive-prompt.jpg){ .doc-screenshot }

10. Dans le dialogue de transmission des données, choisissez **Wi-Fi via le cloud** et appuyez sur **Oui** pour écrire les réglages sur le dispositif.

    ![Sélection du Wi-Fi via le cloud](../../assets/en/guides/configure-wifi-sync/transfer-cloud-settings-prompt.jpg){ .doc-screenshot }

    Les trois premières options sont exclusives : choisissez une méthode principale.

    - **Wi-Fi via le cloud** : les balances envoient les mesures au cloud par le réseau Wi-Fi du rucher.
    - **GPRS via le cloud** : elles envoient les mesures au cloud par Internet mobile de la carte SIM.
    - **SMS** : elles envoient les mesures par SMS sur le réseau mobile, sans Internet mobile.

    !!! warning "Attention — SMS sur iPhone"
        La synchronisation automatique des mesures BeeApiary par SMS sur iPhone n’est pas prise en charge.

    **Bluetooth (BLE)** peut être ajouté séparément à chacune des trois méthodes principales. Le téléphone recherche les balances, qui attendent la connexion. Cela peut augmenter la consommation et réduire l’autonomie des balances.

    Si vous choisissez Bluetooth avec une méthode principale et appuyez sur **Oui**, un avertissement apparaît. Appuyez sur **Oui** pour confirmer, ou sur **Non** pour revenir au choix et ne garder que le Wi-Fi.

    ![Avertissement de consommation en associant Bluetooth à une autre méthode](../../assets/en/guides/configure-wifi-sync/wifi-bluetooth-energy-warning.jpg){ .doc-screenshot }

11. Après l’écriture réussie, l’application indique que les réglages du dispositif sont enregistrés et qu’il faut le redémarrer pour les appliquer.

    ![Confirmation de l’enregistrement des réglages](../../assets/en/guides/configure-wifi-sync/cloud-settings-transfer-success.jpg){ .doc-screenshot }

12. Déconnectez le téléphone de **apiary_net**.
13. Pour appliquer immédiatement les réglages, [redémarrez le dispositif avec la clé magnétique](../guides/set-up-device.md#activation-reset). Vous pouvez aussi attendre le prochain cycle horaire prévu sans redémarrer.

Terminé : au prochain cycle, le dispositif se connectera au Wi-Fi indiqué et transmettra automatiquement les données à l’application.

!!! note "Vérification locale facultative"
    Aucune action supplémentaire n’est généralement nécessaire. Si besoin, [vérifiez les réglages de synchronisation dans l’interface web du dispositif](verify-wifi-sync-settings.md), sans modifier les autres paramètres.

Le fonctionnement et les conditions de conservation sont décrits dans [Connexion Wi-Fi du dispositif](../system/local-wifi.md#apiary-wifi-routing).
