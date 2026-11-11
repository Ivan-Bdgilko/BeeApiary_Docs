# Cómo configurar la sincronización mediante la red Wi-Fi del colmenar

!!! danger "Compatibilidad del dispositivo"
    Esta función solo es compatible con dispositivos fabricados después de agosto de 2026. Los anteriores también pueden obtenerla, pero necesitan una actualización en fábrica. Por ahora no hay ningún parche que pueda instalar el usuario.

Este procedimiento permite al dispositivo enviar datos automáticamente a la aplicación mediante una red Wi-Fi del colmenar con acceso a Internet. Una vez configurado, el teléfono puede estar en cualquier lugar con Internet y el dispositivo no necesita una tarjeta SIM propia.

!!! danger "Función adicional: no la use como único canal"
    Este método depende de un servicio externo de retransmisión. Al aumentar la carga o superar el tráfico gratuito, el servicio puede volverse temporalmente inestable, limitado o de pago. No dependa de él como único canal principal. Mantenga la posibilidad de obtener datos por GSM, Bluetooth, conexión Wi-Fi directa al dispositivo o microSD.

!!! note "Antes de empezar"
    - El dispositivo ya debe estar añadido a la aplicación BeeApiary.
    - La aplicación debe haber recibido datos del dispositivo al menos una vez [por SMS](configure-gsm.md) o haberse sincronizado [por BLE](configure-bluetooth-sync.md).
    - El teléfono debe tener acceso a Internet durante el registro.
    - Debe haber una red Wi-Fi de 2,4 GHz con Internet cerca del dispositivo. Prepare su nombre (SSID) y contraseña.

## Registre el dispositivo en la aplicación

En esta parte no es necesario conectarse al propio dispositivo.

1. Abra el menú principal y seleccione **Registro en la nube**.

    ![Registro en la nube en el menú principal de BeeApiary](../../assets/en/app/main-menu/app-main-menu.png){ .doc-screenshot }

2. En **Dispositivos**, seleccione el dispositivo y pulse **Añadir**.

    Si aún no existe una cuenta en la nube, la aplicación la creará al registrar el primer dispositivo.

    ![Selección de un dispositivo existente](../../assets/en/guides/configure-wifi-sync/select-existing-device.jpg){ .doc-screenshot }

3. Compruebe que el dispositivo desaparece de la lista para añadir y aparece entre los registrados.

    ![Resultado del registro del dispositivo](../../assets/en/guides/configure-wifi-sync/cloud-registration-result.jpg){ .doc-screenshot }

    Tras el registro correcto, la aplicación muestra:

    - el estado **Registro en la nube — registrado**;
    - el Cloud ID del registro;
    - el número en **Dispositivos registrados**;
    - el código para recuperar el acceso al registro.

    El servicio también genera las claves necesarias para la comunicación posterior. **Sincronizar dispositivos manualmente** no es necesario para la configuración inicial habitual.

### Eliminar la cuenta en la nube

Para eliminar la cuenta, pulse **Eliminar cuenta** y confirme. Se borrarán la cuenta y los datos de registro de todos los dispositivos vinculados. Los dispositivos y las mediciones permanecen en la aplicación.

![Confirmación de eliminación de la cuenta](../../assets/en/guides/configure-wifi-sync/delete-account-confirmation.jpg){ .doc-screenshot .cloud-delete-confirmation }

Después de la confirmación del servidor aparece el estado **no registrado**. Si la aplicación indica un tiempo de espera, espere a que termine antes de volver a registrar.

![Estado después de eliminar la cuenta](../../assets/en/guides/configure-wifi-sync/cloud-account-deleted.jpg){ .doc-screenshot }

Tras crear una cuenta nueva, transfiera su configuración al dispositivo como se explica a continuación.

## Configure la red del colmenar

!!! warning "Wi-Fi del dispositivo: solo 2,4 GHz"
    Las básculas BeeApiary admiten Wi-Fi únicamente en 2,4 GHz. Elija un SSID de 2,4 GHz: no pueden conectarse a redes solo de 5 GHz. Si el router usa un SSID para ambas bandas, 2,4 GHz debe estar activado; no es necesario desactivar 5 GHz ni crear otro nombre de red. La limitación afecta a las básculas; el teléfono remoto puede usar cualquier conexión a Internet disponible.

4. En **Red Wi-Fi del dispositivo**, introduzca el nombre (SSID) y la contraseña de la red de 2,4 GHz disponible cerca del dispositivo y pulse **Guardar**. No use un SSID de una red solo de 5 GHz.

    ![Introducción de los ajustes Wi-Fi del colmenar](../../assets/en/guides/configure-wifi-sync/enter-apiary-wifi-settings.jpg){ .doc-screenshot }

5. Después de guardar, desaparece el botón **Guardar**. Los ajustes están guardados en la aplicación y listos para transferirse al dispositivo.

    ![Ajustes Wi-Fi guardados en la aplicación](../../assets/en/guides/configure-wifi-sync/saved-apiary-wifi-settings.jpg){ .doc-screenshot }

    Si cambia el nombre de red o la contraseña, el botón vuelve a aparecer. Púlselo para guardar los nuevos valores.

6. Pulse la flecha atrás. La aplicación indica que el registro se guardó, pero que aún hay que escribir los ajustes en el dispositivo.

    ![Ajustes listos para transferir al dispositivo](../../assets/en/guides/configure-wifi-sync/settings-ready-for-device.jpg){ .doc-screenshot }

## Transfiera los ajustes al dispositivo

7. [Conecte el teléfono al punto de acceso del dispositivo](../quick-start/local-wifi.md): active o reinicie el dispositivo con la llave magnética, conéctese a **apiary_net** y compruebe que se abre la página principal de su interfaz web.
8. Sin desconectarse de **apiary_net**, vuelva a BeeApiary.
9. Cuando la aplicación pregunte si desea descargar el archivo del dispositivo cercano, pulse **Sí** y espere a que termine la descarga.

    ![Solicitud de descarga del archivo del dispositivo cercano](../../assets/en/guides/download-archive/nearby-device-archive-prompt.jpg){ .doc-screenshot }

10. En el diálogo de transmisión de datos, seleccione **Wi-Fi a través de la nube** y pulse **Sí** para escribir los ajustes en el dispositivo.

    ![Selección de Wi-Fi mediante la nube](../../assets/en/guides/configure-wifi-sync/transfer-cloud-settings-prompt.jpg){ .doc-screenshot }

    Las tres primeras opciones son excluyentes: elija un método principal.

    - **Wi-Fi a través de la nube**: las básculas envían mediciones a la nube por la red Wi-Fi del colmenar.
    - **GPRS a través de la nube**: envían mediciones a la nube por Internet móvil de la tarjeta SIM.
    - **SMS**: envían mediciones en mensajes SMS por la red móvil, sin Internet móvil.

    !!! warning "Atención — SMS en iPhone"
        No se admite la sincronización automática de mediciones de BeeApiary por SMS en iPhone.

    Puede añadir **Bluetooth (BLE)** por separado a cualquiera de los tres métodos principales. El teléfono busca las básculas y estas esperan la conexión. Esto puede aumentar el consumo de energía y reducir la autonomía de las básculas.

    Si selecciona Bluetooth junto con un método principal y pulsa **Sí**, aparece una advertencia. Pulse **Sí** para confirmar la combinación o **No** para volver a la selección y dejar solo Wi-Fi.

    ![Advertencia de consumo al combinar Bluetooth con otro método](../../assets/en/guides/configure-wifi-sync/wifi-bluetooth-energy-warning.jpg){ .doc-screenshot }

11. Tras guardar correctamente, la aplicación indica que los ajustes del dispositivo se han guardado y que debe reiniciarlo para aplicarlos.

    ![Confirmación de que se guardaron los ajustes](../../assets/en/guides/configure-wifi-sync/cloud-settings-transfer-success.jpg){ .doc-screenshot }

12. Desconecte el teléfono de **apiary_net**.
13. Para aplicar los ajustes de inmediato, [reinicie el dispositivo con la llave magnética](../guides/set-up-device.md#activation-reset). También puede esperar sin reiniciar al siguiente ciclo programado por hora.

Listo: en el siguiente ciclo, el dispositivo se conectará a la red Wi-Fi indicada y comenzará a enviar datos automáticamente a la aplicación.

!!! note "Comprobación local opcional"
    Normalmente no se necesitan más acciones. Si lo desea, [compruebe los ajustes de sincronización en la interfaz web del dispositivo](verify-wifi-sync-settings.md), sin cambiar otros parámetros.

El funcionamiento y las condiciones de conservación de datos se describen en [Conexión Wi-Fi del dispositivo](../system/local-wifi.md#apiary-wifi-routing).
