# Arılığın Wi-Fi ağı üzerinden eşitleme nasıl yapılandırılır

!!! danger "Cihaz uyumluluğu"
    Bu özellik yalnızca Ağustos 2026 sonrasında üretilen cihazlarda desteklenir. Daha eski cihazlara da eklenebilir, ancak fabrikada güncelleme gereklidir. Şu anda kullanıcının kendisinin yükleyebileceği bir yama yoktur.

Bu işlem, cihazın arılıkta İnternet erişimi olan bir Wi-Fi ağı üzerinden uygulamaya otomatik veri göndermesini sağlar. Kurulumdan sonra telefon İnternet erişimi olan herhangi bir yerde bulunabilir ve cihaz için ayrı bir SIM kart gerekmez.

!!! danger "Ek özellik: tek kanal olarak kullanmayın"
    Bu eşitleme yöntemi harici bir aktarım hizmetine bağlıdır. Yük arttığında veya ücretsiz trafik sınırı aşıldığında hizmet geçici olarak kararsız, kısıtlı ya da ücretli olabilir. Veri almak için tek ana kanal olarak buna güvenmeyin. GSM, Bluetooth, cihaza doğrudan Wi-Fi bağlantısı veya microSD üzerinden veri alma olanağını koruyun.

!!! note "Başlamadan önce"
    - Cihaz BeeApiary uygulamasına önceden eklenmiş olmalıdır.
    - Uygulama bu cihazdan en az bir kez [SMS ile](configure-gsm.md) veri almış veya [BLE ile](configure-bluetooth-sync.md) eşitleme yapmış olmalıdır.
    - Kayıt sırasında telefonun İnternet erişimi olmalıdır.
    - Cihazın yakınında İnternet erişimli 2,4 GHz Wi-Fi ağı bulunmalıdır. Ağ adını (SSID) ve parolasını hazırlayın.

## Cihazı uygulamaya kaydedin

Bu aşamada cihazın kendisine bağlanmak gerekli değildir.

1. Uygulamanın ana menüsünü açın ve **Bulut kaydı** seçeneğini seçin.

    ![BeeApiary ana menüsünde bulut kaydı](../../assets/en/app/main-menu/app-main-menu.png){ .doc-screenshot }

2. **Cihazlar** alanında istediğiniz cihazı seçip **Ekle** düğmesine dokunun.

    Henüz bulut hesabı yoksa uygulama ilk cihaz kaydedilirken bir hesap oluşturur.

    ![Kayıt için mevcut cihazın seçilmesi](../../assets/en/guides/configure-wifi-sync/select-existing-device.jpg){ .doc-screenshot }

3. Cihazın ekleme listesinden kaybolduğunu ve kayıtlı cihazlar arasında göründüğünü kontrol edin.

    ![Cihaz kaydı sonucu](../../assets/en/guides/configure-wifi-sync/cloud-registration-result.jpg){ .doc-screenshot }

    Başarılı kayıttan sonra uygulama şunları gösterir:

    - **Bulut kaydı — kayıtlı** durumu;
    - bu kayda ait Cloud ID;
    - **Kayıtlı cihazlar** listesindeki numara;
    - kayıt erişimini kurtarma kodu.

    Hizmet, cihazla sonraki iletişim için gerekli anahtarları da oluşturur. Normal ilk kurulum için **Cihazları elle eşitle** gerekli değildir.

### Bulut hesabını silme

Bulut hesabını silmek için **Hesabı sil** seçeneğine dokunup işlemi onaylayın. Hesap ve bağlı tüm cihazların kayıt verileri silinir. Uygulamadaki cihazlar ve ölçümler kalır.

![Bulut hesabının silinmesini onaylama](../../assets/en/guides/configure-wifi-sync/delete-account-confirmation.jpg){ .doc-screenshot .cloud-delete-confirmation }

Sunucu onayından sonra **kayıtlı değil** durumu görünür. Uygulama bekleme süresi bildirirse yeniden kaydetmeden önce sürenin dolmasını bekleyin.

![Bulut hesabı silindikten sonraki durum](../../assets/en/guides/configure-wifi-sync/cloud-account-deleted.jpg){ .doc-screenshot }

Yeni hesap oluşturduktan sonra ayarlarını aşağıda açıklandığı gibi cihaza aktarın.

## Arılık ağını belirleyin

!!! warning "Cihaz Wi-Fi bağlantısı: yalnızca 2,4 GHz"
    BeeApiary kovan kantarları yalnızca 2,4 GHz Wi-Fi destekler. 2,4 GHz ağının SSID adını seçin: kantarlar yalnızca 5 GHz çalışan ağa bağlanamaz. Yönlendirici her iki bant için tek SSID kullanıyorsa 2,4 GHz etkin olmalıdır; 5 GHz bandını kapatmak veya ayrı bir ağ adı oluşturmak gerekmez. Bu sınırlama kantarlar içindir; uzaktaki telefon kullanılabilir herhangi bir İnternet bağlantısını kullanabilir.

4. **Cihazın Wi-Fi ağı** bölümüne cihaz yakınındaki 2,4 GHz ağının adını (SSID) ve parolasını girip **Kaydet** düğmesine dokunun. Yalnızca 5 GHz çalışan bir ağın SSID adını kullanmayın.

    ![Arılık Wi-Fi ayarlarının girilmesi](../../assets/en/guides/configure-wifi-sync/enter-apiary-wifi-settings.jpg){ .doc-screenshot }

5. Kaydettikten sonra **Kaydet** düğmesi kaybolur. Bu, ayarların uygulamaya kaydedildiği ve cihaza aktarılmaya hazır olduğu anlamına gelir.

    ![Uygulamada kaydedilen Wi-Fi ayarları](../../assets/en/guides/configure-wifi-sync/saved-apiary-wifi-settings.jpg){ .doc-screenshot }

    Ağ adını veya parolayı değiştirirseniz düğme yeniden görünür. Yeni değerleri kaydetmek için düğmeye dokunun.

6. Geri okuna dokunun. Uygulama kaydın saklandığını, ancak ayarların yine de cihaza yazılması gerektiğini bildirir.

    ![Cihaza aktarılmaya hazır ayarlar](../../assets/en/guides/configure-wifi-sync/settings-ready-for-device.jpg){ .doc-screenshot }

## Ayarları cihaza aktarın

7. [Telefonu cihazın erişim noktasına bağlayın](../quick-start/local-wifi.md): cihazı manyetik anahtarla etkinleştirin veya yeniden başlatın, **apiary_net** ağına bağlanın ve cihazın web arayüzünün ana sayfasının açıldığını kontrol edin.
8. **apiary_net** bağlantısını kesmeden BeeApiary uygulamasına dönün.
9. Uygulama yakındaki cihazın arşivini indirmeyi sorduğunda **Evet** seçeneğine dokunun ve indirme bitene kadar bekleyin.

    ![Yakındaki cihazın arşivini indirme isteği](../../assets/en/guides/download-archive/nearby-device-archive-prompt.jpg){ .doc-screenshot }

10. Veri iletim yöntemi penceresinde **Bulut üzerinden Wi-Fi** seçin ve ayarları cihaza yazmak için **Evet** seçeneğine dokunun.

    ![Bulut üzerinden Wi-Fi seçimi](../../assets/en/guides/configure-wifi-sync/transfer-cloud-settings-prompt.jpg){ .doc-screenshot }

    İlk üç seçenek birbirini dışlar: bir ana yöntem seçin.

    - **Bulut üzerinden Wi-Fi** — kantarlar ölçümleri arılığın Wi-Fi ağı üzerinden buluta gönderir.
    - **Bulut üzerinden GPRS** — kantarlar ölçümleri SIM kartın mobil İnterneti üzerinden buluta gönderir.
    - **SMS** — kantarlar ölçümleri mobil İnternet kullanmadan mobil ağ üzerinden SMS ile gönderir.

    !!! warning "Dikkat — iPhone’da SMS"
        BeeApiary ölçümlerinin iPhone’da SMS ile otomatik eşitlenmesi desteklenmez.

    **Bluetooth (BLE)** üç ana yöntemden herhangi birine ayrıca eklenebilir. Telefon kantarları tarayıp ararken kantarlar bağlantı bekler. Bu durum enerji tüketimini artırabilir ve kantarların pil ömrünü kısaltabilir.

    Bir ana yöntemle birlikte Bluetooth seçip **Evet** seçeneğine dokunursanız bir uyarı görünür. Birleşimi onaylamak için **Evet**, seçime dönüp yalnızca Wi-Fi bırakmak için **Hayır** seçin.

    ![Bluetooth başka bir yöntemle birleştirildiğinde enerji tüketimi uyarısı](../../assets/en/guides/configure-wifi-sync/wifi-bluetooth-energy-warning.jpg){ .doc-screenshot }

11. Başarılı yazma işleminden sonra uygulama cihaz ayarlarının kaydedildiğini ve uygulanmaları için cihazın yeniden başlatılması gerektiğini bildirir.

    ![Cihaz ayarlarının kaydedildiğine ilişkin bildirim](../../assets/en/guides/configure-wifi-sync/cloud-settings-transfer-success.jpg){ .doc-screenshot }

12. Telefonun **apiary_net** bağlantısını kesin.
13. Ayarları hemen uygulamak için [cihazı manyetik anahtarla yeniden başlatın](../guides/set-up-device.md#activation-reset). Alternatif olarak yeniden başlatmadan planlanan bir sonraki saatlik döngüyü bekleyebilirsiniz.

Tamamlandı: cihaz bir sonraki döngüde belirtilen Wi-Fi ağına bağlanacak ve uygulamaya otomatik veri göndermeye başlayacaktır.

!!! note "İsteğe bağlı yerel kontrol"
    Genellikle başka işlem gerekmez. Gerekirse diğer ayarları değiştirmeden [cihazın web arayüzünden kayıtlı eşitleme ayarlarını kontrol edin](verify-wifi-sync-settings.md).

Çalışma biçimi ve veri saklama koşulları [Cihazın Wi-Fi bağlantısı](../system/local-wifi.md#apiary-wifi-routing) bölümünde açıklanmıştır.
