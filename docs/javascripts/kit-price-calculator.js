(() => {
  'use strict';

  const script = typeof document !== 'undefined' ? document.currentScript : null;
  const iosPrice = 1000;
  const translations = {
  "uk": [
    "Калькулятор вартості комплекту",
    "Система",
    "Модель ваг",
    "Додаткові опції",
    "Орієнтовна вартість",
    "Замовити вибрану модель",
    "Замовлення BeeApiary",
    "Закрити",
    "QR-код замовлення у WhatsApp",
    "Написати у WhatsApp",
    "Скопіювати текст",
    "Текст замовлення",
    "Базова",
    "З плюсіком",
    "Підсилена батарея",
    "Сонячна панель",
    "Подовжена антена",
    "Датчик вологості та тиску",
    "OLED-екран",
    "Датчик руху",
    "Курс НБУ",
    "Ціну моделі перевірено",
    "Готуємо QR-код…",
    "QR-код недоступний. Скористайтеся посиланням WhatsApp нижче.",
    "Текст замовлення скопійовано.",
    "Виділіть і скопіюйте текст замовлення.",
    "Не вдалося завантажити ціни. Спробуйте пізніше."
  ],
  "en": [
    "Kit price calculator",
    "System",
    "Scale model",
    "Additional options",
    "Estimated price",
    "Order selected model",
    "BeeApiary order",
    "Close",
    "WhatsApp order QR code",
    "Message on WhatsApp",
    "Copy message",
    "Order message",
    "Basic",
    "With support",
    "Extended battery",
    "Solar panel",
    "Extended antenna",
    "Humidity and pressure sensor",
    "OLED display",
    "Motion sensor",
    "NBU rate",
    "Model price checked",
    "Preparing QR code…",
    "QR code unavailable. Use the WhatsApp link below.",
    "Order message copied.",
    "Select and copy the order message.",
    "Could not load prices. Please try again later."
  ],
  "de": [
    "Komplettpreis berechnen",
    "System",
    "Waagenmodell",
    "Zusatzoptionen",
    "Ungefährer Preis",
    "Ausgewähltes Modell bestellen",
    "BeeApiary-Bestellung",
    "Schließen",
    "QR-Code für die WhatsApp-Bestellung",
    "Über WhatsApp schreiben",
    "Nachricht kopieren",
    "Bestellnachricht",
    "Basis",
    "Mit Untergestell",
    "Zusätzlicher Akku",
    "Solarmodul",
    "Verlängerte Antenne",
    "Feuchte- und Drucksensor",
    "OLED-Display",
    "Bewegungsmelder",
    "NBU-Wechselkurs",
    "Modellpreis geprüft",
    "QR-Code wird erstellt…",
    "QR-Code nicht verfügbar. Nutzen Sie den WhatsApp-Link unten.",
    "Bestellnachricht kopiert.",
    "Bestellnachricht markieren und kopieren.",
    "Preise konnten nicht geladen werden. Bitte später erneut versuchen."
  ],
  "es": [
    "Calculadora del precio del equipo",
    "Sistema",
    "Modelo de báscula",
    "Opciones adicionales",
    "Precio aproximado",
    "Pedir el modelo seleccionado",
    "Pedido de BeeApiary",
    "Cerrar",
    "Código QR del pedido por WhatsApp",
    "Escribir por WhatsApp",
    "Copiar mensaje",
    "Mensaje del pedido",
    "Básico",
    "Con soporte",
    "Batería adicional",
    "Panel solar",
    "Antena extendida",
    "Sensor de humedad y presión",
    "Pantalla OLED",
    "Sensor de movimiento",
    "Tipo de cambio del NBU",
    "Precio del modelo verificado",
    "Preparando código QR…",
    "Código QR no disponible. Use el enlace de WhatsApp inferior.",
    "Mensaje del pedido copiado.",
    "Seleccione y copie el mensaje del pedido.",
    "No se pudieron cargar los precios. Inténtelo más tarde."
  ],
  "fr": [
    "Calculateur du prix du kit",
    "Système",
    "Modèle de balance",
    "Options supplémentaires",
    "Prix estimé",
    "Commander le modèle choisi",
    "Commande BeeApiary",
    "Fermer",
    "Code QR de commande WhatsApp",
    "Écrire sur WhatsApp",
    "Copier le message",
    "Message de commande",
    "De base",
    "Avec support",
    "Batterie supplémentaire",
    "Panneau solaire",
    "Antenne prolongée",
    "Capteur d’humidité et de pression",
    "Écran OLED",
    "Détecteur de mouvement",
    "Taux de la NBU",
    "Prix du modèle vérifié",
    "Préparation du code QR…",
    "Code QR indisponible. Utilisez le lien WhatsApp ci-dessous.",
    "Message de commande copié.",
    "Sélectionnez et copiez le message de commande.",
    "Impossible de charger les prix. Réessayez plus tard."
  ],
  "pl": [
    "Kalkulator ceny zestawu",
    "System",
    "Model wagi",
    "Opcje dodatkowe",
    "Orientacyjna cena",
    "Zamów wybrany model",
    "Zamówienie BeeApiary",
    "Zamknij",
    "Kod QR zamówienia WhatsApp",
    "Napisz w WhatsApp",
    "Kopiuj wiadomość",
    "Wiadomość zamówienia",
    "Podstawowy",
    "Z podstawą",
    "Dodatkowy akumulator",
    "Panel słoneczny",
    "Przedłużona antena",
    "Czujnik wilgotności i ciśnienia",
    "Ekran OLED",
    "Czujnik ruchu",
    "Kurs NBU",
    "Cenę modelu sprawdzono",
    "Przygotowywanie kodu QR…",
    "Kod QR jest niedostępny. Użyj poniższego łącza WhatsApp.",
    "Wiadomość zamówienia skopiowana.",
    "Zaznacz i skopiuj wiadomość zamówienia.",
    "Nie udało się załadować cen. Spróbuj później."
  ],
  "pt-BR": [
    "Calculadora de preço do kit",
    "Sistema",
    "Modelo da balança",
    "Opções adicionais",
    "Preço estimado",
    "Encomendar modelo selecionado",
    "Pedido BeeApiary",
    "Fechar",
    "Código QR do pedido pelo WhatsApp",
    "Enviar mensagem pelo WhatsApp",
    "Copiar mensagem",
    "Mensagem do pedido",
    "Básico",
    "Com suporte",
    "Bateria adicional",
    "Painel solar",
    "Antena estendida",
    "Sensor de umidade e pressão",
    "Tela OLED",
    "Sensor de movimento",
    "Câmbio do NBU",
    "Preço do modelo verificado",
    "Preparando código QR…",
    "Código QR indisponível. Use o link do WhatsApp abaixo.",
    "Mensagem do pedido copiada.",
    "Selecione e copie a mensagem do pedido.",
    "Não foi possível carregar os preços. Tente novamente mais tarde."
  ],
  "tr": [
    "Set fiyatı hesaplayıcı",
    "Sistem",
    "Tartı modeli",
    "Ek seçenekler",
    "Tahmini fiyat",
    "Seçili modeli sipariş et",
    "BeeApiary siparişi",
    "Kapat",
    "WhatsApp sipariş QR kodu",
    "WhatsApp üzerinden yaz",
    "Mesajı kopyala",
    "Sipariş mesajı",
    "Temel",
    "Destekli",
    "Ek pil",
    "Güneş paneli",
    "Uzatılmış anten",
    "Nem ve basınç sensörü",
    "OLED ekran",
    "Hareket sensörü",
    "NBU kuru",
    "Model fiyatı kontrol tarihi",
    "QR kodu hazırlanıyor…",
    "QR kodu kullanılamıyor. Aşağıdaki WhatsApp bağlantısını kullanın.",
    "Sipariş mesajı kopyalandı.",
    "Sipariş mesajını seçip kopyalayın.",
    "Fiyatlar yüklenemedi. Daha sonra tekrar deneyin."
  ]
};
  const optionOrder = ['B', 'SP', 'A', 'HP', 'Sc', 'Mo'];
  const orderOptionCodes = ['SP', 'HP', 'B', 'A', 'Sc', 'Mo'];
  function optionPriceUah(priceUsd, rate) {
    // Two USD decimal places and four rate decimal places give six exact places.
    // Discard floating-point noise before rounding the converted price up.
    const priceUah = Number((priceUsd * rate).toFixed(6));
    return Math.ceil(priceUah / 100) * 100;
  }

  function calculate(modelUah, iosSelected, selectedOptionsUah, rate) {
    const totalUah = modelUah + (iosSelected ? iosPrice : 0)
      + selectedOptionsUah.reduce((sum, amount) => sum + amount, 0);
    return { totalUah, totalUsd: totalUah / rate };
  }

  function formatOrderMessage(model, iosSelected, optionCodes, amount, currency = 'UAH') {
    const modelCode = model === 'improved' ? 'Extra' : 'Base';
    const codes = [modelCode, ...orderOptionCodes.filter((code) => optionCodes.includes(code))];
    if (iosSelected) codes.unshift('iOS');
    return `Hi!\n${codes.join(',')} = ${currency === 'UAH' ? Math.round(amount) : amount.toFixed(2) + ' ' + currency}`;
  }

  function setupOrder(root, getMessage, t) {
    const dialog = root.querySelector('dialog');
    const chat = dialog.querySelector('[data-kit-chat]');
    const qrImage = dialog.querySelector('[data-kit-qr]');
    const qrStatus = dialog.querySelector('[data-kit-qr-status]');
    const copyStatus = dialog.querySelector('[data-kit-copy-status]');
    const messageField = dialog.querySelector('textarea');

    async function showQr(href) {
      try {
        const { qrcode } = await import(new URL('vendor/qrcode-generator-2.0.4.js', script.src));
        if (!dialog.open || chat.href !== href) return;
        const qr = qrcode(0, 'M');
        qr.addData(href);
        qr.make();
        qrImage.src = qr.createDataURL(4, 16);
        qrImage.hidden = false;
        qrStatus.hidden = true;
      } catch (error) {
        if (!dialog.open || chat.href !== href) return;
        console.warn('Kit order QR could not be generated:', error);
        qrStatus.textContent = t[23];
      }
    }

    async function copyMessage(manual = false) {
      const message = messageField.value;
      try {
        await navigator.clipboard.writeText(message);
        if (!dialog.open || message !== messageField.value) return;
        copyStatus.textContent = t[24];
        messageField.hidden = true;
      } catch {
        if (!manual || !dialog.open || message !== messageField.value) return;
        copyStatus.textContent = t[25];
        messageField.hidden = false;
        messageField.focus();
        messageField.select();
      }
    }

    root.querySelector('[data-kit-order]').addEventListener('click', () => {
      const message = getMessage();
      chat.href = `${root.dataset.kitWhatsapp}?text=${encodeURIComponent(message)}`;
      messageField.value = message;
      messageField.hidden = true;
      copyStatus.textContent = '';
      qrImage.hidden = true;
      qrStatus.textContent = t[22];
      qrStatus.hidden = false;
      dialog.showModal();
      if (matchMedia('(pointer: coarse)').matches && navigator.clipboard?.writeText) {
        copyMessage();
      }
      showQr(chat.href);
    });

    dialog.querySelector('[data-kit-copy]').addEventListener('click', () => copyMessage(true));
  }

  function render(root, snapshot, prices, locale, t) {
    const rate = snapshot.usdRate.uahPerUsd;
    const currency = locale === 'uk' ? 'UAH' : locale === 'en' ? 'USD' : 'EUR';
    const eurRate = snapshot.eurRate?.uahPerEur;
    if (currency === 'EUR' && (!Number.isFinite(eurRate) || eurRate <= 0)) throw new Error('Invalid EUR exchange rate');
    const converted = (uah) => currency === 'UAH' ? uah : uah / (currency === 'USD' ? rate : eurRate);
    const money = new Intl.NumberFormat(locale, { style: 'currency', currency, currencyDisplay: 'code', maximumFractionDigits: currency === 'UAH' ? 0 : 2 });
    const dollars = new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD', currencyDisplay: 'code' });
    const rateFormat = new Intl.NumberFormat(locale, { maximumFractionDigits: 4 });
    const dateFormat = new Intl.DateTimeFormat(locale, { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'UTC' });
    const formatDate = (date) => dateFormat.format(new Date(date));
    const formatPrice = (uah) => currency === 'UAH'
      ? `${new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 0 }).format(uah)} грн`
      : money.format(converted(uah));
    if (!Number.isFinite(rate) || rate <= 0) throw new Error('Invalid exchange rate');

    root.innerHTML = `<h3>${t[0]}</h3>
      <fieldset class="battery-calculator__choice">
        <legend>${t[1]}</legend>
        <div class="battery-calculator__segments kit-price-calculator__pair">
          <label><input type="checkbox" name="kit-system" value="android" checked><span>Android</span></label>
          <label><input type="checkbox" name="kit-system" value="ios"><span>iOS <small>+${formatPrice(iosPrice)}</small></span></label>
        </div>
      </fieldset>
      <fieldset class="battery-calculator__choice">
        <legend>${t[2]}</legend>
        <div class="battery-calculator__segments kit-price-calculator__pair" data-kit-models></div>
      </fieldset>
      <fieldset class="battery-calculator__choice">
        <legend>${t[3]}</legend>
        <div class="battery-calculator__segments kit-price-calculator__options" data-kit-options></div>
      </fieldset>
      <output class="battery-calculator__summary kit-price-calculator__total" aria-live="polite">
        ${t[4]} <strong data-kit-total-uah></strong>
        <small data-kit-total-usd></small>
      </output>
      <p class="kit-price-calculator__source" data-kit-source></p>
      <button class="calculator-action calculator-action--primary kit-price-calculator__order" type="button" data-kit-order aria-haspopup="dialog">
        ${t[5]}
      </button>
      <dialog class="kit-order-dialog" aria-labelledby="kit-order-title">
        <form method="dialog">
          <button class="kit-order-dialog__close" type="submit" aria-label="${t[7]}" autofocus>×</button>
        </form>
        <h3 id="kit-order-title">${t[6]}</h3>
        <p data-kit-qr-status role="status" hidden></p>
        <img class="kit-order-dialog__qr" data-kit-qr alt="${t[8]}" hidden>
        <div class="kit-order-dialog__actions">
          <a class="calculator-action calculator-action--primary" data-kit-chat target="_blank" rel="noopener">${t[9]}</a>
          <button class="calculator-action calculator-action--secondary" type="button" data-kit-copy>${t[10]}</button>
        </div>
        <p data-kit-copy-status role="status"></p>
        <textarea readonly hidden rows="3" aria-label="${t[11]}"></textarea>
      </dialog>`;

    const models = root.querySelector('[data-kit-models]');
    const options = root.querySelector('[data-kit-options]');
    const systems = [...root.querySelectorAll('input[name="kit-system"]')];
    const ios = systems.find((input) => input.value === 'ios');
    const totalUah = root.querySelector('[data-kit-total-uah]');
    const totalUsd = root.querySelector('[data-kit-total-usd]');
    const source = root.querySelector('[data-kit-source]');
    const rateInfo = `${t[20]} USD/UAH ${rateFormat.format(rate)} · ${formatDate(snapshot.usdRate.date)}`
      + (currency === 'EUR' ? ` · EUR/UAH ${rateFormat.format(eurRate)} · ${formatDate(snapshot.eurRate.date)}` : '');
    let orderMessage = '';

    for (const [model, name] of Object.entries({ basic: t[12], improved: t[13] })) {
      const data = snapshot.models[model];
      const imagePath = model === 'basic'
        ? '../assets/common/system/overview/beeapiary-transparent-system-components.webp'
        : '../assets/common/device/additional-options/improved-scales-with-support.webp';
      if (!Number.isFinite(data.uah) || data.uah <= 0) {
        throw new Error('Missing model data');
      }
      const label = document.createElement('label');
      label.innerHTML = '<img alt=""><input type="radio" name="kit-model"><span></span>';
      const input = label.querySelector('input');
      const preview = label.querySelector('img');
      input.value = model;
      input.checked = model === 'basic';
      preview.className = 'kit-price-calculator__photo';
      preview.width = model === 'basic' ? 1500 : 1327;
      preview.height = model === 'basic' ? 1049 : 1186;
      preview.decoding = 'async';
      preview.src = new URL(imagePath, script.src).href;
      label.querySelector('span').textContent = `${name} · ${formatPrice(data.uah)}`;
      models.append(label);
    }

    const optionDetails = new Map();
    for (const price of prices) {
      const usd = Number(price.textContent.trim().replace(',', '.'));
      if (!Number.isFinite(usd) || usd <= 0) throw new Error('Invalid option price');
      const uah = optionPriceUah(usd, rate);
      const name = t[14 + optionOrder.indexOf(price.dataset.kitCode)];
      const label = document.createElement('label');
      label.innerHTML = '<input type="checkbox" name="kit-option"><span><small></small></span>';
      const input = label.querySelector('input');
      label.querySelector('span').prepend(name);
      label.querySelector('small').textContent = `+${formatPrice(uah)}`;
      options.append(label);
      optionDetails.set(input, { code: price.dataset.kitCode, uah });
    }

    function update() {
      const selectedSystems = systems.filter((input) => input.checked);
      const onlyOneSystem = selectedSystems.length === 1;
      for (const input of systems) {
        input.setAttribute('aria-disabled', String(onlyOneSystem && input.checked));
      }
      const model = models.querySelector(':checked').value;
      const data = snapshot.models[model];
      const selectedOptions = Array.from(options.querySelectorAll(':checked'), (input) => optionDetails.get(input));
      const total = calculate(data.uah, ios.checked, selectedOptions.map(({ uah }) => uah), rate);
      totalUah.textContent = `≈ ${formatPrice(total.totalUah)}`;
      totalUsd.textContent = currency === 'USD' ? '' : `≈ ${dollars.format(total.totalUsd)}`;
      source.textContent = `${rateInfo} · ${t[21]} ${formatDate(data.checkedOn)}`;
      orderMessage = formatOrderMessage(
        model,
        ios.checked,
        selectedOptions.map(({ code }) => code),
        converted(total.totalUah),
        currency
      );
    }

    setupOrder(root, () => orderMessage, t);
    root.addEventListener('change', (event) => {
      if (systems.includes(event.target) && !systems.some((input) => input.checked)) {
        event.target.checked = true;
      }
      update();
    });
    update();
  }

  async function initialize() {
    const root = document.querySelector('.kit-price-calculator');
    if (!root) return;
    const language = (document.documentElement.lang || 'uk').toLowerCase();
    const locale = language === 'pt-br' || language === 'pt' ? 'pt-BR' : language.split('-')[0];
    const key = translations[locale] ? locale : 'en';
    const t = translations[key];
    try {
      const response = await fetch(new URL('../data/kit-prices.json', script.src));
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      let prices = document.querySelectorAll('[data-kit-option]');
      if (!prices.length) {
        const optionResponse = await fetch(new URL('../device/additional-options/', script.src));
        if (!optionResponse.ok) throw new Error(`HTTP ${optionResponse.status}`);
        const page = new DOMParser().parseFromString(await optionResponse.text(), 'text/html');
        prices = page.querySelectorAll('[data-kit-option]');
      }
      if (prices.length !== optionOrder.length || new Set([...prices].map((price) => price.dataset.kitCode)).size !== optionOrder.length
          || [...prices].some((price) => !optionOrder.includes(price.dataset.kitCode))) throw new Error('Invalid options');
      render(root, await response.json(), prices, key, t);
    } catch (error) {
      console.warn('Kit price calculator could not load prices:', error);
      root.innerHTML = `<h3>${t[0]}</h3><p>${t[26]}</p>`;
    }
    root.hidden = false;
    if (root.id && location.hash === `#${root.id}`) {
      root.scrollIntoView();
    }
  }

  if (script) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize);
    else initialize();
  }
  if (typeof module !== 'undefined') module.exports = { optionPriceUah, calculate, formatOrderMessage };
})();
