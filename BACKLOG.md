# Backlog документації BeeApiary

## Застосунок і GSM

- [ ] **Оновити зображення додавання пристрою для GSM**

  Підготувати актуальні screenshots вибору команди **Додати пристрій**, форми нового пристрою, введення номера встановленої SIM-картки та результату додавання. Замінити пов'язані застарілі зображення на сторінці `docs/uk/app/installation.md`, перевірити відповідність чинному інтерфейсу застосунку й відсутність приватних номерів у публічних матеріалах.

  Перевірити пов'язані GSM-інструкції, оновити alt-тексти та виконати `mkdocs build --strict`.

## Локалізація скриншотів і неперекладених сторінок

- [ ] **Підготувати скриншоти та переклади документації**

  Мета: поступово підготувати актуальні зображення українською, англійською та німецькою. Для інших мов документації використовувати англійські зображення за правилами `AGENTS.md`. Спільні файли замінювати один раз і перевіряти всі сторінки, які на них посилаються. Джерела в `new/` зберігати без змін.

  Перелік нижче ґрунтується на аудиті від 26.12.2026: він охоплює сторінки з відсутніми локалізованими скриншотами та неперекладені сторінки. Перед створенням нових кадрів звірити фактичну мову та актуальність інтерфейсу; однакова копія в каталогах EN/DE не означає наявність перекладу.

  ### 1. Лише скриншоти застосунку BeeApiary

  - [ ] [`docs/uk/guides/configure-wifi-sync.md`](docs/uk/guides/configure-wifi-sync.md) — текст не перекладено. Підготувати EN/DE для семи кадрів у `docs/assets/uk/guides/configure-wifi-sync/`:
    - `select-existing-device.jpg`;
    - `cloud-registration-result.jpg`;
    - `enter-apiary-wifi-settings.jpg`;
    - `saved-apiary-wifi-settings.jpg`;
    - `settings-ready-for-device.jpg`;
    - `transfer-cloud-settings-prompt.jpg`;
    - `cloud-settings-transfer-success.jpg`.

    На цій сторінці також використано спільні за змістом скриншоти головного меню та запиту на завантаження архіву; для них уже є EN/DE-файли. Використовувати наявні canonical-assets, не створювати дублікати.

  ### 2. Змішані скриншоти застосунку та вебінтерфейсу пристрою

  - У межах поточного переліку таких сторінок не виявлено. Якщо з'являться нові кадри обох інтерфейсів на одній сторінці, додати її сюди після перевірки.

  ### 3. Лише скриншоти вебінтерфейсу пристрою

  - [ ] [`docs/uk/device/additional-settings.md`](docs/uk/device/additional-settings.md) — текст перекладено; підготувати EN/DE для `docs/assets/uk/device/additional-settings/device-additional-settings.jpg`. Файл також використовується інструкцією перевірки Wi-Fi нижче.
  - [ ] [`docs/uk/device/calibration-and-tare.md`](docs/uk/device/calibration-and-tare.md) — текст перекладено; підготувати EN/DE для файлів у `docs/assets/uk/device/calibration-and-tare/`:
    - `open-scale-settings.png`;
    - `calibration-steps.png`;
    - `zero-calibration-progress.png`;
    - `reference-weight-selection.png`;
    - `reference-weight-calibration-progress.png`;
    - `calibration-result.png`;
    - `known-tare-weight-form.png`;
    - `use-current-weight-as-zero.png`.
  - [ ] [`docs/uk/device/power.md`](docs/uk/device/power.md) — текст перекладено; локалізувати `docs/assets/uk/device/power/battery-charge-status.png`. Решта зображень сторінки — спільні фотографії обладнання.
  - [ ] [`docs/uk/guides/configure-gsm.md`](docs/uk/guides/configure-gsm.md) — текст не перекладено. Підготувати EN/DE для таких кадрів:
    - у `docs/assets/uk/guides/configure-gsm/`: `user-phone-number-settings.png`, `primary-phone-number-form.png`, `additional-phone-number-form.png`, `saved-primary-phone-number.png`, `device-phone-number.png`;
    - у `docs/assets/uk/system/gsm-and-sms/`: `android-message-format.png`, `human-message-format.png`, `open-sending-schedule.png`, `sending-hours-selection.png`, `saved-four-hour-schedule.png`.
  - [ ] [`docs/uk/guides/verify-wifi-sync-settings.md`](docs/uk/guides/verify-wifi-sync-settings.md) — текст не перекладено. Підготувати EN/DE для `docs/assets/uk/guides/verify-wifi-sync-settings/open-additional-settings.jpg` і `additional-settings-warning.jpg`; третій кадр — спільний `docs/assets/uk/device/additional-settings/device-additional-settings.jpg`, зазначений вище.
  - [ ] [`docs/uk/system/time-synchronization.md`](docs/uk/system/time-synchronization.md) — текст не перекладено; локалізувати `docs/assets/uk/system/time-synchronization/last-synchronization-time.png`.

  ### 4. Неперекладені сторінки без скриншотів

  - [ ] [`docs/uk/system/bluetooth.md`](docs/uk/system/bluetooth.md) — провести змістове рев'ю та після погодження перекласти.

  ### 5. Кадри з прикладу користувача: окремо проаналізувати

  Перевірити, чи справді потрібна локалізація кожного кадру, чи він уже застарілий і чи достатньо одного спільного зображення. Ідентифікація за мініатюрами, позначена як імовірна, потребує звірки.

  - [ ] Кнопка налаштування ваги на світлому вебекрані — [`docs/uk/device/calibration-and-tare.md`](docs/uk/device/calibration-and-tare.md), `docs/assets/uk/device/calibration-and-tare/open-scale-settings.png`.
  - [ ] Довгий світлий екран налаштувань — імовірно, [`docs/uk/device/additional-settings.md`](docs/uk/device/additional-settings.md), `docs/assets/uk/device/additional-settings/device-additional-settings.jpg`; звірити з оригіналом мініатюри. Той самий asset використано на `docs/uk/guides/verify-wifi-sync-settings.md`.
  - [ ] Рядок **«Батарея»** — [`docs/uk/device/power.md`](docs/uk/device/power.md), `docs/assets/uk/device/power/battery-charge-status.png`.
  - [ ] Інший довгий світлий вебекран — перевірити кадри [`docs/uk/guides/configure-gsm.md`](docs/uk/guides/configure-gsm.md) і [`docs/uk/guides/verify-wifi-sync-settings.md`](docs/uk/guides/verify-wifi-sync-settings.md); точний файл за мініатюрою не встановлено.
  - [ ] Стисле SMS із вимірюваннями — [`docs/uk/system/gsm-and-sms.md`](docs/uk/system/gsm-and-sms.md), `docs/assets/uk/system/gsm-and-sms/compressed-app-message.png`. Це екран повідомлення телефона, а не застосунку BeeApiary; визначити, чи потребує він локалізації.
  - [ ] Темний екран із жовтими кнопками — імовірно, [`docs/uk/guides/configure-wifi-sync.md`](docs/uk/guides/configure-wifi-sync.md), `docs/assets/uk/guides/configure-wifi-sync/select-existing-device.jpg`; звірити з оригіналом мініатюри та іншими кадрами процедури.
  - [ ] Рядок **«Синхронізован…»** — [`docs/uk/system/time-synchronization.md`](docs/uk/system/time-synchronization.md), `docs/assets/uk/system/time-synchronization/last-synchronization-time.png`.

  ### Окремо: системні екрани телефона та SMS

  - [ ] [`docs/uk/guides/configure-local-wifi.md`](docs/uk/guides/configure-local-wifi.md) — текст не перекладено; EN/DE потрібні для системних екранів Android `docs/assets/uk/guides/configure-local-wifi/apiary-network-list.png` та `apiary-network-connection.png`.
  - [ ] [`docs/uk/system/gsm-and-sms.md`](docs/uk/system/gsm-and-sms.md) — текст не перекладено; перевірити приклади повідомлень `docs/assets/uk/system/gsm-and-sms/human-readable-message.png` і `compressed-app-message.png`. Визначити потребу в перекладі кожного: стисле SMS містить переважно технічні дані, а не інтерфейс застосунку.

  ### Завершення кожного етапу

  - [ ] Після отримання кадрів розмістити їх у canonical-каталогах `uk`, `en`, `de`, оновити посилання й alt-тексти та перевірити всі повторні використання.
  - [ ] Сторінки `not_ready` перекладати лише після погодження змісту; синхронізувати статуси українських джерел і перевірити fallback для решти мов.
  - [ ] Перевірити зображення й посилання, `mkdocs build --strict` і `git diff --check`.
