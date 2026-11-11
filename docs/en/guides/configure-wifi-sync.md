# How to configure synchronization over the apiary Wi-Fi network

!!! danger "Device compatibility"
    This feature is supported only by devices manufactured after August 2026. Earlier devices can also receive it, but require an update at the factory. There is currently no patch for users to install themselves.

This procedure enables the device to send data automatically to the app through an Internet-connected Wi-Fi network at the apiary. Once configured, the phone can be anywhere with Internet access, and the device does not need its own SIM card.

!!! danger "Supplementary feature: do not use as your only channel"
    This synchronization method depends on an external relay service. As usage grows or free traffic limits are exceeded, the service may temporarily become unstable, restricted, or paid. Do not rely on it as the only primary channel for receiving data. Keep the ability to retrieve data through GSM, Bluetooth, a direct Wi-Fi connection to the device, or microSD.

!!! note "Before you begin"
    - The device must already be added to the BeeApiary app.
    - The app must have received data from this device at least once [via SMS](configure-gsm.md) or synchronized [via BLE](configure-bluetooth-sync.md).
    - The phone must have Internet access during registration.
    - An Internet-connected 2.4 GHz Wi-Fi network must be available near the device. Have its name (SSID) and password ready.

## Register the device in the app

A connection to the device itself is not needed during this part.

1. Open the app’s main menu and select **Cloud registration**.

    ![Cloud registration in the BeeApiary app main menu](../../assets/en/app/main-menu/app-main-menu.png){ .doc-screenshot }

2. In **Devices**, select the required device and tap **Add**.

    If there is no cloud account yet, the app will create one when the first device is registered.

    ![Selecting an existing device for registration](../../assets/en/guides/configure-wifi-sync/select-existing-device.jpg){ .doc-screenshot }

3. Make sure the device disappears from the list for adding and appears among the registered devices.

    ![Result of device registration](../../assets/en/guides/configure-wifi-sync/cloud-registration-result.jpg){ .doc-screenshot }

    After successful registration, the app shows:

    - the **Cloud registration — registered** status;
    - the Cloud ID for this registration;
    - the number in **Registered devices**;
    - the recovery code for access to the registration.

    The service also creates the keys needed for subsequent communication with the device. **Sync devices manually** is not needed for normal initial setup.

### Deleting the cloud account

To delete the cloud account, tap **Delete account** and confirm. The account and registration data of all linked devices will be deleted. Devices and measurements in the app remain.

![Confirming deletion of the cloud account](../../assets/en/guides/configure-wifi-sync/delete-account-confirmation.jpg){ .doc-screenshot .cloud-delete-confirmation }

After the server confirms deletion, the status changes to **not registered**. If the app reports a waiting period, wait for it to expire before registering again.

![Status after deleting the cloud account](../../assets/en/guides/configure-wifi-sync/cloud-account-deleted.jpg){ .doc-screenshot }

After creating a new account, transfer its settings to the device as described below.

## Set the apiary network

!!! warning "Device Wi-Fi: 2.4 GHz only"
    BeeApiary hive scales support Wi-Fi only on 2.4 GHz. Choose a 2.4 GHz SSID: the scales cannot connect to a 5 GHz-only network. If the router uses one SSID for both bands, 2.4 GHz must be enabled; there is no need to disable 5 GHz or create a separate network name. This restriction applies to the scales; the remote phone can use any available Internet connection.

4. Under **Device Wi-Fi network**, enter the name (SSID) and password of the 2.4 GHz Wi-Fi network available near the device, then tap **Save**. Do not use an SSID for a 5 GHz-only network.

    ![Entering the apiary Wi-Fi network settings](../../assets/en/guides/configure-wifi-sync/enter-apiary-wifi-settings.jpg){ .doc-screenshot }

5. After saving, **Save** disappears. This means the settings are saved in the app and ready to transfer to the device.

    ![Saved Wi-Fi settings in the app](../../assets/en/guides/configure-wifi-sync/saved-apiary-wifi-settings.jpg){ .doc-screenshot }

    If you change the network name or password, the button appears again. Tap it to save the new values.

6. Tap the back arrow. The app reports that registration is saved, but the settings still need to be written to the device.

    ![Settings ready to transfer to the device](../../assets/en/guides/configure-wifi-sync/settings-ready-for-device.jpg){ .doc-screenshot }

## Transfer settings to the device

7. [Connect the phone to the device access point](../quick-start/local-wifi.md): activate or restart the device with the magnetic key, connect to **apiary_net**, and check that the device web interface home page opens.
8. Without disconnecting from **apiary_net**, return to the BeeApiary app.
9. When the app asks **“Device nearby. Download archive?”**, tap **Yes** and wait for the download to finish.

    ![Prompt to download the archive from a nearby device](../../assets/en/guides/download-archive/nearby-device-archive-prompt.jpg){ .doc-screenshot }

10. In **Data transfer method**, select **Wi-Fi via the cloud** and tap **Yes** to write the settings to the device.

    ![Choosing Wi-Fi via the cloud as the data transmission method](../../assets/en/guides/configure-wifi-sync/transfer-cloud-settings-prompt.jpg){ .doc-screenshot }

    The first three options are mutually exclusive: choose one primary method.

    - **Wi-Fi via the cloud** — the scales send measurements to the cloud through the apiary Wi-Fi network.
    - **GPRS via the cloud** — the scales send measurements to the cloud using the SIM card’s mobile Internet.
    - **SMS** — the scales send measurements as SMS messages over the mobile network, without mobile Internet.

    !!! warning "Attention — SMS on iPhone"
        Automatic synchronization of BeeApiary measurements by SMS on iPhone is not supported.

    **Bluetooth (BLE)** can be added separately to any of the three primary methods. The phone scans and searches for the scales, while the scales wait for a connection. This can increase power consumption and shorten the scales’ battery life.

    If you select Bluetooth together with a primary method and tap **Yes**, a warning appears. Tap **Yes** to confirm the combination, or **No** to return to the selection and leave only Wi-Fi.

    ![Power consumption warning when combining Bluetooth with another synchronization method](../../assets/en/guides/configure-wifi-sync/wifi-bluetooth-energy-warning.jpg){ .doc-screenshot }

11. After a successful write, the app reports: “Device settings saved. Restart the device to apply them.”

    ![Message confirming the device settings were saved](../../assets/en/guides/configure-wifi-sync/cloud-settings-transfer-success.jpg){ .doc-screenshot }

12. Disconnect the phone from **apiary_net**.
13. To apply the settings immediately, [restart the device with the magnetic key](../guides/set-up-device.md#activation-reset). Alternatively, wait for the next scheduled hourly cycle without restarting.

Done: during the next cycle, the device connects to the specified Wi-Fi network and begins automatically sending data to the app.

!!! note "Optional local verification"
    Extra steps are usually unnecessary. If needed, [check the saved synchronization settings through the device web interface](verify-wifi-sync-settings.md) without changing other settings.

The operating principle and data retention conditions are described under [Device Wi-Fi connection](../system/local-wifi.md#apiary-wifi-routing).
