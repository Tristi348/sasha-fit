/* =========================================================
   app.js - загрузка data.json (с мгновенным обновлением из GitHub),
   рендер всех 12 блоков, лайтбокс, карусель, скидки и сезонные эффекты
   ========================================================= */

const FALLBACK_DATA = {
  theme: "amber",
  season: { effect: "none", bannerEnabled: false, bannerText: "" },
  site: {
    title: "Александра - персональный фитнес-тренер в Новосибирске",
    description: "Персональные тренировки в фитнес-клубе «Экстрим Фитнес» (м. Студенческая) и онлайн-ведение. Первая тренировка бесплатно.",
    brandName: "АЛЕКСАНДРА",
    brandRole: "ПЕРСОНАЛЬНЫЙ ТРЕНЕР",
    cityNote: "Персональный тренер в Новосибирске",
    showFloatingCta: true
  },
  contacts: {
    telegramUsername: "anisova_sssk",
    telegramUrl: "https://t.me/anisova_sssk",
    instagramUsername: "anisova_sssk",
    instagramUrl: "https://instagram.com/anisova_sssk",
    clubName: "Фитнес-клуб «Экстрим Фитнес»",
    address: "Новосибирск, ул. Геодезическая, 4/1, «Экстрим Фитнес»",
    addressShort: "ул. Геодезическая, 4/1, Новосибирск",
    metroNote: "Метро «Студенческая» - 2 минуты пешком",
    hours: "Пн-сб, 8:00-21:00",
    map2gisUrl: "https://2gis.ru/novosibirsk/search/%D0%AD%D0%BA%D1%81%D1%82%D1%80%D0%B8%D0%BC%20%D0%A4%D0%B8%D1%82%D0%BD%D0%B5%D1%81%20%D0%93%D0%B5%D0%BE%D0%B4%D0%B5%D0%B7%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B0%D1%8F%204%2F1",
    mapLat: 54.989858,
    mapLon: 82.903631,
    mapFallbackImage: "assets/map-2gis.png",
    reviewsLinkLabel: "Карточка и отзывы в Instagram* →"
  },
  hero: {
    topBadge: "ЗАЛ В НОВОСИБИРСКЕ И ОНЛАЙН",
    titleLine1: "СТРОЙНЕЕ",
    titleLine2: "И СИЛЬНЕЕ",
    subtitle: "Я Александра, персональный тренер в Новосибирске. Тренировки в комфортной атмосфере: помогаю достигать целей и становиться лучшей версией себя.",
    primaryBtn: "Записаться на пробную",
    primaryTgMessage: "Привет! Хочу записаться на бесплатную пробную тренировку 🙂",
    secondaryBtn: "Посмотреть программы",
    note: "Отвечу в Telegram в течение часа",
    scarcityBadge: "БЕРУ 3 НОВЫХ КЛИЕНТКИ В МЕСЯЦ",
    photo: "assets/hero-trainer.jpg"
  },
  help: {
    heading: "С ЧЕМ Я ПОМОГАЮ",
    items: [
      { title: "«ХОЧУ УБРАТЬ ЖИВОТ»", text: "Подтянуть тело и убрать бока" },
      { title: "«ХОЧУ ПОХУДЕТЬ»", text: "Силовые и питание без запретов" },
      { title: "«ПОДТЯНУТЬ ЯГОДИЦЫ И СДЕЛАТЬ РЕЛЬЕФ»", text: "Красивый рельеф без перегруза" },
      { title: "«СТАТЬ СИЛЬНЕЕ»", text: "Выносливее и увереннее в себе" }
    ]
  },
  about: {
    heading: "ОБО МНЕ",
    text: "Я - Александра, персональный тренер в Новосибирске. Помогаю клиентам двигаться к целям через грамотные тренировки, индивидуальный подход и поддержку. Для меня важно не просто провести тренировку, а помочь человеку полюбить движение и увидеть реальные изменения.",
    photo: "assets/about-trainer.jpg",
    stats: [
      { value: "8 ЛЕТ", label: "опыта тренировок" },
      { value: "100+", label: "клиенток" },
      { value: "5", label: "сертификатов" }
    ]
  },
  education: {
    heading: "ОБРАЗОВАНИЕ",
    sticker: "ОБУЧЕНИЕ И ПРАКТИКА",
    items: [
      { num: "01", title: "Фитнес-тренер", subtitle: "Московский институт переподготовки", badge: "ТРЕНИРОВКИ", chips: [], docPhoto: "" },
      { num: "02", title: "Нутрициология и микронутриенты", subtitle: "", badge: "ПИТАНИЕ", chips: [], docPhoto: "" },
      { num: "03", title: "Колледж им. Дмитрия Никифорова", subtitle: "", badge: "ПОДГОТОВКА", chips: [], docPhoto: "" },
      { num: "04", title: "Курсы", subtitle: "", badge: "СПЕЦИАЛИЗАЦИЯ", chips: ["Работа с позвоночником и осанкой", "Баночный массаж", "Фасциальный массаж"], docPhoto: "" }
    ]
  },
  programs: {
    heading: "ПРОГРАММЫ И ЦЕНЫ",
    cards: [
      {
        badge: "",
        featured: false,
        title: "ПРОБНАЯ ТРЕНИРОВКА",
        subtitle: "Знакомство с тренером и залом",
        features: ["Знакомство с тренером", "Определение целей", "Знакомство с залом"],
        price: "Бесплатно",
        oldPrice: "",
        period: "",
        discountEnabled: false,
        discountText: "",
        buttonText: "Записаться",
        tgMessage: "Привет! Хочу записаться на бесплатную пробную тренировку 🙂"
      },
      {
        badge: "ХИТ",
        featured: true,
        title: "АБОНЕМЕНТ НА 12 ТРЕНИРОВОК",
        subtitle: "Индивидуальные занятия с тренером",
        features: ["12 тренировок", "Рост нагрузки", "Контроль техники", "Работа над результатом"],
        price: "10 000 ₽",
        oldPrice: "",
        period: "",
        discountEnabled: false,
        discountText: "",
        buttonText: "Записаться",
        tgMessage: "Привет! Интересует абонемент на 12 тренировок 💪"
      },
      {
        badge: "",
        featured: false,
        title: "ОНЛАЙН-ВЕДЕНИЕ",
        subtitle: "Индивидуальный план и поддержка",
        features: ["Программа тренировок", "Сопровождение онлайн", "Контроль прогресса"],
        price: "8 000 ₽",
        oldPrice: "",
        period: "в месяц",
        discountEnabled: false,
        discountText: "",
        buttonText: "Записаться",
        tgMessage: "Привет! Интересует онлайн-ведение ✨"
      }
    ],
    combo: {
      badge: "ПАКЕТ",
      title: "АБОНЕМЕНТ НА 8 ТРЕНИРОВОК",
      subtitle: "8 000 ₽ · индивидуальный подход к вам",
      discountEnabled: false,
      discountText: "",
      buttonText: "Подробнее",
      tgMessage: "Привет! Подскажи, пожалуйста, подробнее про абонемент на 8 тренировок"
    }
  },
  results: {
    heading: "РЕЗУЛЬТАТЫ И ОТЗЫВЫ",
    photos: [
      { src: "assets/result-1.jpg", alt: "Результат клиентки до и после" },
      { src: "assets/result-2.png", alt: "Тренировка в зале с Александрой" },
      { src: "assets/result-3.png", alt: "Команда клиенток в зале" },
      { src: "assets/result-4.png", alt: "Силовая тренировка под контролем тренера" }
    ],
    reviews: [
      { text: "Саша - прекрасный тренер! Волшебница, которая прописала мне такие тренировки, чтобы я больше не мучилась от проблем с поясницей!! Она учитывает все индивидуальные особенности человека, и выстраивает грамотную силовую программу! С ней я полюбила железо!)", author: "@cookies.kate.k" },
      { text: "Хотела бы оставить пару слов.\nЯ пришла к Саше на ведение полгода назад с запросом нарастить мышечную массу и поддерживать здоровую физическую форму. Уже сейчас я вижу первые результаты. 🤩💪\nОсобенно ценно, что у Саши индивидуальный подход к каждому клиенту. Она постоянно подбирает упражнения, которые работают именно для тебя.\nВремя тренировки проходит незаметно, так как с Сашей можно как поговорить по душам, так и посмеяться. 🤗✨", author: "@bemit5" },
      { text: "Чудесный тренер, и прекрасный человек, который вытащит тебя из пропасти своей любовью к спорту!!! И привьёт эту любовь тебе ❤️‍🔥🫶🏻😘", author: "@kkeffaa" },
      { text: "Присоединяюсь ко всем словам! Саша - тренер, который горит своим делом. Всегда находит подход к каждому. И отдельно хочу отметить её невероятное упорство - она реально пахарь! Если уж взялась за дело, то доведет до конца 💪🏽\nСАМАЯ ЛУЧШАЯ ЖЕНЩИНА НА СВЕТЕ!!!", author: "@dali_221" },
      { text: "Тренер 💪🏻 который любит свою работу, всегда ответственно относится к тренировкам своих подопечных 😍", author: "@goryachay" }
    ],
    moreReviewsLabel: "Больше отзывов - в Instagram* →"
  },
  steps: {
    heading: "КАК НАЧАТЬ",
    items: [
      { num: "1", title: "НАПИШИТЕ МНЕ", text: "В Telegram - отвечу и подберу время" },
      { num: "2", title: "ПРОБНАЯ ТРЕНИРОВКА", text: "Познакомимся, оценим уровень и цели" },
      { num: "3", title: "ПРОГРАММА ПОД ВАС", text: "Составлю план тренировок и питания" }
    ]
  },
  faq: {
    heading: "ЧАСТЫЕ ВОПРОСЫ",
    items: [
      { question: "Нужно ли иметь опыт тренировок?", answer: "Нет, можно прийти даже с нулевым опытом. Начнём с вашего уровня подготовки." },
      { question: "Подойдут ли тренировки новичкам?", answer: "Да, программа подбирается индивидуально, с учётом возможностей и целей." },
      { question: "Помогут ли тренировки похудеть?", answer: "Регулярные тренировки в сочетании с правильным питанием помогают добиться желаемых изменений." },
      { question: "Нужно ли самому составлять программу?", answer: "Нет, я помогу подобрать упражнения и выстроить тренировочный процесс." },
      { question: "Где проходят тренировки?", answer: "В фитнес-клубе «Экстрим Фитнес» по адресу: ул. Геодезическая, 4/1, Новосибирск." }
    ]
  },
  cta: {
    titleLine1: "ГОТОВЫ",
    titleLine2: "НАЧАТЬ?",
    text: "Первая тренировка - бесплатно. Познакомимся, посмотрим, как вы двигаетесь, и составим план.",
    buttonText: "Записаться в Telegram",
    tgMessage: "Привет! Хочу записаться на бесплатную пробную тренировку 🙂",
    note: "Напишите в Telegram - отвечу в течение часа"
  },
  legal: {
    fullName: "",
    inn: "",
    statusLabel: "Самозанятая",
    medicalDisclaimer: "Тренировки носят информационный характер и не являются медицинской услугой. Результаты индивидуальны.",
    metaDisclaimer: "*Meta Platforms Inc. признана экстремистской организацией на территории РФ"
  }
};

function detectGitHubInfo() {
  const host = window.location.hostname;
  if (!host.endsWith(".github.io")) return null;
  const owner = host.replace(/\.github\.io$/, "");
  const parts = window.location.pathname.split("/").filter(Boolean);
  const repo = parts.length > 0 && parts[0] !== "index.html" ? parts[0] : `${owner}.github.io`;
  return { owner, repo };
}

function attachRawFallback(imgEl, relPath) {
  if (!imgEl || !relPath || relPath.startsWith("data:") || relPath.startsWith("http")) return;
  const gh = detectGitHubInfo();
  if (!gh) return;
  imgEl.addEventListener("error", () => {
    if (imgEl.dataset.fallbackTried) return;
    imgEl.dataset.fallbackTried = "1";
    imgEl.src = `https://raw.githubusercontent.com/${gh.owner}/${gh.repo}/main/${relPath}`;
  });
}

function buildTelegramLink(username, message) {
  const clean = (username || "anisova_sssk").replace(/^@/, "").trim();
  const base = `https://t.me/${clean}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

function showTelegramFallbackToast(domain, webUrl) {
  let toast = document.getElementById("tg-fallback-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "tg-fallback-toast";
    toast.className = "tg-toast";
    document.body.appendChild(toast);
  }
  const handle = `@${domain}`;
  toast.innerHTML = `
    <div class="tg-toast__text">Если приложение Telegram не открылось - скопируй ник <strong>${escapeHtml(handle)}</strong></div>
    <div class="tg-toast__actions">
      <button type="button" class="tg-toast__btn tg-toast__btn--primary" id="tg-toast-copy">Скопировать ${escapeHtml(handle)}</button>
      <a href="${escapeHtml(webUrl)}" target="_blank" rel="noopener" class="tg-toast__btn">Через браузер</a>
      <button type="button" class="tg-toast__close" id="tg-toast-close" aria-label="Закрыть">&times;</button>
    </div>
  `;
  toast.classList.add("is-visible");

  document.getElementById("tg-toast-copy")?.addEventListener("click", async (e) => {
    try {
      await navigator.clipboard.writeText(handle);
      e.target.textContent = "Скопировано ✓";
    } catch {
      e.target.textContent = handle;
    }
  });
  document.getElementById("tg-toast-close")?.addEventListener("click", () => {
    toast.classList.remove("is-visible");
  });
}

function initTelegramDeepLinks() {
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    || (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
  if (!isMobile) return;

  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://t.me/"]');
    if (!link) return;

    let url;
    try {
      url = new URL(link.href);
    } catch {
      return;
    }

    const domain = url.pathname.replace(/^\/+/, "").split("/")[0];
    if (!domain) return;
    const text = url.searchParams.get("text") || "";
    const tgAppUrl = `tg://resolve?domain=${encodeURIComponent(domain)}${text ? `&text=${encodeURIComponent(text)}` : ""}`;

    e.preventDefault();
    const startedAt = Date.now();
    window.location.href = tgAppUrl;

    setTimeout(() => {
      if (!document.hidden && Date.now() - startedAt < 2600) {
        showTelegramFallbackToast(domain, link.href);
      }
    }, 1700);
  });
}

function buildInstagramLink(username, fallbackUrl) {
  if (fallbackUrl && fallbackUrl.startsWith("http")) return fallbackUrl;
  const clean = (username || "anisova_sssk").replace(/^@/, "").trim();
  return `https://instagram.com/${clean}`;
}

function getByPath(obj, path) {
  return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ---------- Universal Lightbox (Results photos + Education docs) ---------- */

const lightboxController = {
  items: [],
  index: 0,
  bound: false,
  open(items, startIndex = 0) {
    if (!Array.isArray(items) || items.length === 0) return;
    this.items = items;
    this.initOnce();
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    this.show(startIndex);
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  },
  show(idx) {
    const img = document.getElementById("lightbox-img");
    const counter = document.getElementById("lightbox-counter");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    if (!img || this.items.length === 0) return;
    this.index = (idx + this.items.length) % this.items.length;
    const item = this.items[this.index];
    img.dataset.fallbackTried = "";
    img.src = item.src;
    img.alt = item.alt || "";
    attachRawFallback(img, item.src);
    if (counter) {
      counter.textContent = `${this.index + 1} / ${this.items.length}`;
      counter.hidden = this.items.length <= 1;
    }
    if (prevBtn) prevBtn.hidden = this.items.length <= 1;
    if (nextBtn) nextBtn.hidden = this.items.length <= 1;
  },
  close() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  },
  initOnce() {
    if (this.bound) return;
    this.bound = true;
    const lb = document.getElementById("lightbox");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    if (!lb) return;

    closeBtn?.addEventListener("click", () => this.close());
    prevBtn?.addEventListener("click", () => this.show(this.index - 1));
    nextBtn?.addEventListener("click", () => this.show(this.index + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) this.close(); });

    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") this.close();
      if (e.key === "ArrowLeft" && this.items.length > 1) this.show(this.index - 1);
      if (e.key === "ArrowRight" && this.items.length > 1) this.show(this.index + 1);
    });

    let touchX = 0;
    lb.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (this.items.length <= 1) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 45) this.show(dx > 0 ? this.index - 1 : this.index + 1);
    }, { passive: true });
  }
};

/* ---------- Simple Fields & Seasonal Effects ---------- */

function applySimpleFields(data) {
  if (data.theme === "pine" || data.theme === "amber") {
    document.documentElement.setAttribute("data-theme", data.theme);
  }
  if (data.site?.title) {
    document.title = data.site.title;
  }

  document.querySelectorAll("[data-field]").forEach((el) => {
    const key = el.getAttribute("data-field");
    const val = key === "brandName" || key === "brandRole"
      ? data.site?.[key]
      : getByPath(data, key);
    if (typeof val === "string") {
      el.textContent = val;
    }
  });

  document.querySelectorAll("[data-img]").forEach((el) => {
    const val = getByPath(data, el.getAttribute("data-img"));
    if (val) {
      el.setAttribute("src", val);
      attachRawFallback(el, val);
    }
  });

  const tgUser = data.contacts?.telegramUsername || "anisova_sssk";
  const igUser = data.contacts?.instagramUsername || "anisova_sssk";
  const igUrl = buildInstagramLink(igUser, data.contacts?.instagramUrl);

  const heroTg = buildTelegramLink(tgUser, data.hero?.primaryTgMessage);
  document.querySelectorAll('[data-tg-link="hero"]').forEach((a) => a.setAttribute("href", heroTg));

  const ctaTg = buildTelegramLink(tgUser, data.cta?.tgMessage || data.hero?.primaryTgMessage);
  document.querySelectorAll('[data-tg-link="cta"]').forEach((a) => a.setAttribute("href", ctaTg));

  const contactsTg = buildTelegramLink(tgUser, "Привет! Хочу узнать подробнее про тренировки");
  document.querySelectorAll('[data-tg-link="contacts"]').forEach((a) => a.setAttribute("href", contactsTg));

  ["more-reviews-link", "contacts-ig-btn", "contacts-reviews-link"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("href", igUrl);
  });

  const footerTg = document.getElementById("footer-tg-link");
  if (footerTg) {
    footerTg.setAttribute("href", buildTelegramLink(tgUser));
    footerTg.textContent = `Telegram - @${tgUser.replace(/^@/, "")}`;
  }

  const footerIg = document.getElementById("footer-ig-link");
  if (footerIg) {
    footerIg.setAttribute("href", igUrl);
    footerIg.textContent = `Instagram* - ${igUser.replace(/^@/, "")}`;
  }

  const mapFallback = document.getElementById("map-fallback-img");
  if (mapFallback && data.contacts?.mapFallbackImage) {
    mapFallback.setAttribute("src", data.contacts.mapFallbackImage);
  }

  const mapLink = document.getElementById("map-2gis-link");
  if (mapLink && data.contacts?.map2gisUrl) {
    mapLink.setAttribute("href", data.contacts.map2gisUrl);
  }

  // Self-employed line (only shown when fullName or inn is filled)
  const seEl = document.getElementById("footer-self-employed");
  if (seEl && data.legal) {
    const parts = [];
    const name = (data.legal.fullName || "").trim();
    const inn = (data.legal.inn || "").trim();
    const status = (data.legal.statusLabel || "Самозанятая").trim();
    if (name) parts.push(`${status} ${name}`);
    else if (inn) parts.push(status);
    if (inn) parts.push(`ИНН ${inn}`);
    if (parts.length > 0) {
      seEl.textContent = parts.join(" · ");
      seEl.hidden = false;
    } else {
      seEl.hidden = true;
    }
  }
}

function initSeasonalEffects(data) {
  const season = data.season || { effect: "none", bannerEnabled: false, bannerText: "" };

  // Top promo bar
  const bar = document.getElementById("promo-bar");
  const barText = document.getElementById("promo-bar-text");
  const barClose = document.getElementById("promo-bar-close");
  if (bar && barText) {
    if (season.bannerEnabled && (season.bannerText || "").trim()) {
      barText.textContent = season.bannerText.trim();
      bar.hidden = false;
      barClose?.addEventListener("click", () => { bar.hidden = true; });
    } else {
      bar.hidden = true;
    }
  }

  const effect = season.effect || "none";
  document.body.setAttribute("data-season", effect);

  const canvas = document.getElementById("season-canvas");
  if (!canvas) return;
  if (effect === "none" || effect === "summer") {
    canvas.style.display = "none";
    return;
  }
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    canvas.style.display = "none";
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.style.display = "block";

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const isMobile = w < 640;
  const particles = [];

  if (effect === "winter") {
    const count = isMobile ? 24 : 42;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.8 + Math.random() * 3.2,
        vy: 0.55 + Math.random() * 0.9,
        vx: -0.3 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.45
      });
    }
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.phase += 0.015;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.phase) * 0.35;
        if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; }
        if (p.x > w + 10) p.x = -10;
        if (p.x < -10) p.x = w + 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        ctx.shadowColor = "rgba(20, 18, 16, 0.14)";
        ctx.shadowBlur = 3;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  } else if (effect === "spring") {
    const count = isMobile ? 16 : 26;
    const colors = ["rgba(244, 155, 168, 0.65)", "rgba(249, 198, 179, 0.7)", "rgba(238, 118, 92, 0.45)"];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        rx: 4 + Math.random() * 4,
        ry: 2.2 + Math.random() * 2.2,
        vy: 0.5 + Math.random() * 0.75,
        vx: 0.25 + Math.random() * 0.45,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.03,
        phase: Math.random() * Math.PI * 2,
        color: colors[i % colors.length]
      });
    }
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.phase += 0.02;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.phase) * 0.5;
        p.rot += p.vrot;
        if (p.y > h + 15) { p.y = -15; p.x = Math.random() * w; }
        if (p.x > w + 15) p.x = -15;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  } else if (effect === "promo") {
    const count = isMobile ? 45 : 75;
    const accent = data.theme === "pine" ? "#157A62" : "#EE3F14";
    const colors = [accent, "#141210", "#F2B705", "#FFFFFF"];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: -20 - Math.random() * (h * 0.6),
        w: 6 + Math.random() * 5,
        h: 4 + Math.random() * 4,
        vy: 2.2 + Math.random() * 2.6,
        vx: (Math.random() - 0.5) * 2.2,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.14,
        color: colors[i % colors.length]
      });
    }
    const start = performance.now();
    const duration = 3600;
    const tick = (now) => {
      const elapsed = now - start;
      if (elapsed > duration) {
        ctx.clearRect(0, 0, w, h);
        canvas.style.display = "none";
        return;
      }
      const fade = elapsed > duration - 800 ? Math.max(0, (duration - elapsed) / 800) : 1;
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = fade;
      for (const p of particles) {
        p.y += p.vy;
        p.x += p.vx;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}

/* ---------- Section Renderers ---------- */

function renderHelp(data) {
  const grid = document.getElementById("help-grid");
  if (!grid || !Array.isArray(data.help?.items)) return;

  grid.innerHTML = data.help.items
    .map(
      (item) => `
      <article class="help-card reveal">
        <h3 class="h3 help-card__title">${escapeHtml(item.title)}</h3>
        <p class="help-card__text">${escapeHtml(item.text)}</p>
      </article>`
    )
    .join("");
}

function renderAboutStats(data) {
  const wrap = document.getElementById("about-stats");
  if (!wrap || !Array.isArray(data.about?.stats)) return;

  wrap.innerHTML = data.about.stats
    .map(
      (st) => `
      <div class="stat-row">
        <span class="stat-row__val">${escapeHtml(st.value)}</span>
        <span class="stat-row__label">${escapeHtml(st.label)}</span>
      </div>`
    )
    .join("");
}

function renderEducation(data) {
  const list = document.getElementById("education-list");
  if (!list || !Array.isArray(data.education?.items)) return;

  const docPhotos = [];
  list.innerHTML = data.education.items
    .map((item, idx) => {
      const num = item.num || String(idx + 1).padStart(2, "0");
      const hasSub = Boolean(item.subtitle && item.subtitle.trim());
      const hasChips = Array.isArray(item.chips) && item.chips.length > 0;
      const hasDoc = Boolean(item.docPhoto && item.docPhoto.trim());
      const centeredClass = !hasSub && !hasChips && !hasDoc ? " edu-row--centered" : "";

      const chipsHtml = hasChips
        ? `<div class="edu-row__chips">${item.chips
            .map((ch) => `<span class="edu-chip">${escapeHtml(ch)}</span>`)
            .join("")}</div>`
        : "";

      let docHtml = "";
      if (hasDoc) {
        const docIdx = docPhotos.length;
        docPhotos.push({ src: item.docPhoto.trim(), alt: `Документ - ${item.title}` });
        docHtml = `
          <button type="button" class="edu-row__doc-btn" data-edu-doc-index="${docIdx}" aria-label="Открыть документ: ${escapeHtml(item.title)}">
            <img src="${escapeHtml(item.docPhoto.trim())}" alt="${escapeHtml(item.title)}" class="edu-row__doc-thumb" loading="lazy">
            <span>Смотреть документ ↗</span>
          </button>`;
      }

      return `
      <div class="edu-row${centeredClass}">
        <span class="edu-row__num">${escapeHtml(num)}</span>
        <div class="edu-row__body">
          <h3 class="edu-row__title">${escapeHtml(item.title)}</h3>
          ${hasSub ? `<p class="edu-row__sub">${escapeHtml(item.subtitle)}</p>` : ""}
          ${chipsHtml}
          ${docHtml}
        </div>
        ${item.badge ? `<span class="edu-row__cat">${escapeHtml(item.badge)}</span>` : ""}
      </div>`;
    })
    .join("");

  list.querySelectorAll("[data-edu-doc-index]").forEach((btn) => {
    const idx = Number(btn.getAttribute("data-edu-doc-index"));
    const thumb = btn.querySelector("img");
    if (thumb && docPhotos[idx]) attachRawFallback(thumb, docPhotos[idx].src);
    btn.addEventListener("click", () => lightboxController.open(docPhotos, idx));
  });
}

function renderPrograms(data) {
  const grid = document.getElementById("programs-grid");
  const comboEl = document.getElementById("combo-card");
  const tgUser = data.contacts?.telegramUsername || "anisova_sssk";

  if (grid && Array.isArray(data.programs?.cards)) {
    grid.innerHTML = data.programs.cards
      .map((card) => {
        const featured = Boolean(card.featured);
        const btnClass = featured ? "btn btn--light" : "btn btn--primary";
        const href = buildTelegramLink(tgUser, card.tgMessage || `Привет! Интересует программа «${card.title}»`);
        const featuresHtml = (card.features || [])
          .map((f) => `<li>${escapeHtml(f)}</li>`)
          .join("");

        const showDiscount = Boolean(card.discountEnabled && (card.discountText || "").trim());
        const discountHtml = showDiscount
          ? `<span class="discount-sticker">${escapeHtml(card.discountText.trim())}</span>`
          : "";

        const oldPriceHtml = (card.oldPrice || "").trim()
          ? `<span class="prog-card__old-price">${escapeHtml(card.oldPrice.trim())}</span>`
          : "";

        return `
        <article class="prog-card${featured ? " prog-card--featured" : ""} reveal">
          ${discountHtml}
          <div class="prog-card__top">
            ${card.badge ? `<span class="tag tag--accent-deep">${escapeHtml(card.badge)}</span>` : ""}
            <h3 class="h3 prog-card__title">${escapeHtml(card.title)}</h3>
            ${card.subtitle ? `<p class="prog-card__sub">${escapeHtml(card.subtitle)}</p>` : ""}
          </div>
          <ul class="prog-card__list">${featuresHtml}</ul>
          <div class="prog-card__bottom">
            <div class="prog-card__price-row">
              <span class="prog-card__price">${escapeHtml(card.price)}</span>
              ${oldPriceHtml}
              ${card.period ? `<span class="prog-card__period">${escapeHtml(card.period)}</span>` : ""}
            </div>
            <a href="${href}" target="_blank" rel="noopener" class="${btnClass}">${escapeHtml(card.buttonText || "Записаться")}</a>
          </div>
        </article>`;
      })
      .join("");
  }

  if (comboEl && data.programs?.combo) {
    const c = data.programs.combo;
    const href = buildTelegramLink(tgUser, c.tgMessage || `Привет! Подскажи подробнее про «${c.title}»`);
    const showDiscount = Boolean(c.discountEnabled && (c.discountText || "").trim());
    const discountHtml = showDiscount
      ? `<span class="discount-sticker">${escapeHtml(c.discountText.trim())}</span>`
      : "";

    comboEl.innerHTML = `
      ${discountHtml}
      <div class="combo-card__body">
        ${c.badge ? `<span class="tag tag--dark">${escapeHtml(c.badge)}</span>` : ""}
        <h3 class="h3 combo-card__title">${escapeHtml(c.title)}</h3>
        <p class="combo-card__sub">${escapeHtml(c.subtitle)}</p>
      </div>
      <a href="${href}" target="_blank" rel="noopener" class="btn btn--outline">${escapeHtml(c.buttonText || "Подробнее")}</a>
    `;
  }
}

function renderResultsAndReviews(data) {
  const wrap = document.getElementById("results-photos-wrap");
  const photos = Array.isArray(data.results?.photos) ? data.results.photos : [];

  if (wrap) {
    const isCarousel = photos.length > 4;
    const buttonsHtml = photos
      .map(
        (ph, idx) => `
        <button type="button" class="result-photo-btn" data-lightbox-index="${idx}" aria-label="Открыть фото ${idx + 1} крупно">
          <img src="${escapeHtml(ph.src)}" alt="${escapeHtml(ph.alt || `Результат ${idx + 1}`)}" loading="lazy">
        </button>`
      )
      .join("");

    if (!isCarousel) {
      wrap.innerHTML = `<div class="results-photos" id="results-photos">${buttonsHtml}</div>`;
    } else {
      wrap.innerHTML = `
        <div class="results-photos-viewport" id="photos-viewport">
          <div class="results-photos--carousel" id="photos-track">${buttonsHtml}</div>
        </div>
        <div class="carousel-controls">
          <div class="carousel-pagination">
            <div class="carousel-dots" id="photos-dots" role="tablist" aria-label="Фото результатов">
              ${photos.map((_, idx) => `<button type="button" class="carousel-dot${idx === 0 ? " is-active" : ""}" data-photo-slide="${idx}" role="tab" aria-label="Фото ${idx + 1}" aria-selected="${idx === 0 ? "true" : "false"}"></button>`).join("")}
            </div>
            <span class="caption" id="photos-counter">1 / ${photos.length}</span>
          </div>
          <div class="carousel-arrows">
            <button type="button" class="carousel-arrow" id="photos-prev" aria-label="Предыдущее фото">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <button type="button" class="carousel-arrow" id="photos-next" aria-label="Следующее фото">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>`;
      initPhotosCarousel(photos.length);
    }

    let draggedRecently = false;
    const vp = document.getElementById("photos-viewport");
    if (vp) {
      vp.addEventListener("mousedown", () => { draggedRecently = false; });
      vp.addEventListener("mousemove", (e) => { if (e.buttons === 1) draggedRecently = true; });
    }

    wrap.querySelectorAll("[data-lightbox-index]").forEach((btn) => {
      const idx = Number(btn.getAttribute("data-lightbox-index"));
      const img = btn.querySelector("img");
      if (img && photos[idx]) attachRawFallback(img, photos[idx].src);
      btn.addEventListener("click", () => {
        if (draggedRecently) { draggedRecently = false; return; }
        lightboxController.open(photos, idx);
      });
    });
  }

  const track = document.getElementById("reviews-track");
  const dotsWrap = document.getElementById("carousel-dots");
  const reviews = Array.isArray(data.results?.reviews) ? data.results.reviews : [];

  if (track) {
    track.innerHTML = reviews
      .map(
        (rev) => `
        <article class="review-card">
          <span class="review-card__quote" aria-hidden="true">«</span>
          <p class="review-card__text">${escapeHtml(rev.text)}</p>
          <p class="review-card__author">${escapeHtml(rev.author)}</p>
        </article>`
      )
      .join("");
  }

  if (dotsWrap) {
    dotsWrap.innerHTML = reviews
      .map(
        (_, idx) => `
        <button type="button" class="carousel-dot${idx === 0 ? " is-active" : ""}" data-slide="${idx}" role="tab" aria-label="Отзыв ${idx + 1}" aria-selected="${idx === 0 ? "true" : "false"}"></button>`
      )
      .join("");
  }

  initReviewsCarousel(reviews.length);
}

function initPhotosCarousel(total) {
  const viewport = document.getElementById("photos-viewport");
  const track = document.getElementById("photos-track");
  const prevBtn = document.getElementById("photos-prev");
  const nextBtn = document.getElementById("photos-next");
  const counter = document.getElementById("photos-counter");
  const dots = Array.from(document.querySelectorAll("#photos-dots .carousel-dot"));
  if (!viewport || !track || total === 0) return;

  let current = 0;

  function getStepWidth() {
    const first = track.querySelector(".result-photo-btn");
    if (!first) return 276;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap) || 24;
    return first.offsetWidth + gap;
  }

  function updateUI(idx) {
    current = Math.max(0, Math.min(total - 1, idx));
    if (counter) counter.textContent = `${current + 1} / ${total}`;
    dots.forEach((d, i) => {
      const active = i === current;
      d.classList.toggle("is-active", active);
      d.setAttribute("aria-selected", String(active));
    });
    if (prevBtn) prevBtn.disabled = current <= 0;
    if (nextBtn) {
      const atEnd = viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 8;
      nextBtn.disabled = current >= total - 1 || atEnd;
    }
  }

  function scrollToSlide(idx) {
    const clamped = Math.max(0, Math.min(total - 1, idx));
    viewport.scrollTo({ left: clamped * getStepWidth(), behavior: "smooth" });
    updateUI(clamped);
  }

  prevBtn?.addEventListener("click", () => scrollToSlide(current - 1));
  nextBtn?.addEventListener("click", () => scrollToSlide(current + 1));

  dots.forEach((d) => {
    d.addEventListener("click", () => scrollToSlide(Number(d.getAttribute("data-photo-slide"))));
  });

  let timer = null;
  viewport.addEventListener("scroll", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const idx = Math.round(viewport.scrollLeft / getStepWidth());
      updateUI(idx);
    }, 60);
  }, { passive: true });

  let isDown = false;
  let startX = 0;
  let startScroll = 0;

  viewport.addEventListener("mousedown", (e) => {
    isDown = true;
    startX = e.pageX;
    startScroll = viewport.scrollLeft;
    viewport.classList.add("is-dragging");
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    viewport.scrollLeft = startScroll - (e.pageX - startX);
  });

  window.addEventListener("mouseup", () => {
    if (!isDown) return;
    isDown = false;
    viewport.classList.remove("is-dragging");
  });

  updateUI(0);
}

function initReviewsCarousel(total) {
  const viewport = document.getElementById("reviews-viewport");
  const track = document.getElementById("reviews-track");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const counter = document.getElementById("carousel-counter");
  const dots = Array.from(document.querySelectorAll("#carousel-dots .carousel-dot"));

  if (!viewport || !track || total === 0) return;

  let current = 0;

  function getStepWidth() {
    const first = track.querySelector(".review-card");
    if (!first) return 504;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap) || 24;
    return first.offsetWidth + gap;
  }

  function updateUI(idx) {
    current = Math.max(0, Math.min(total - 1, idx));
    if (counter) counter.textContent = `${current + 1} / ${total}`;
    dots.forEach((d, i) => {
      const active = i === current;
      d.classList.toggle("is-active", active);
      d.setAttribute("aria-selected", String(active));
    });
    if (prevBtn) prevBtn.disabled = current <= 0;
    if (nextBtn) {
      const atEnd = viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 8;
      nextBtn.disabled = current >= total - 1 || (atEnd && current >= total - 2);
    }
  }

  function scrollToSlide(idx) {
    const clamped = Math.max(0, Math.min(total - 1, idx));
    viewport.scrollTo({ left: clamped * getStepWidth(), behavior: "smooth" });
    updateUI(clamped);
  }

  prevBtn?.addEventListener("click", () => scrollToSlide(current - 1));
  nextBtn?.addEventListener("click", () => scrollToSlide(current + 1));

  dots.forEach((d) => {
    d.addEventListener("click", () => {
      const idx = Number(d.getAttribute("data-slide"));
      scrollToSlide(idx);
    });
  });

  let scrollTimer = null;
  viewport.addEventListener("scroll", () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      const step = getStepWidth();
      const idx = Math.round(viewport.scrollLeft / step);
      updateUI(idx);
    }, 60);
  }, { passive: true });

  let isDown = false;
  let startX = 0;
  let startScroll = 0;

  viewport.addEventListener("mousedown", (e) => {
    isDown = true;
    startX = e.pageX;
    startScroll = viewport.scrollLeft;
    viewport.classList.add("is-dragging");
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    const dx = e.pageX - startX;
    viewport.scrollLeft = startScroll - dx;
  });

  window.addEventListener("mouseup", () => {
    if (!isDown) return;
    isDown = false;
    viewport.classList.remove("is-dragging");
  });

  updateUI(0);
}

function renderSteps(data) {
  const grid = document.getElementById("steps-grid");
  if (!grid || !Array.isArray(data.steps?.items)) return;

  grid.innerHTML = data.steps.items
    .map(
      (st) => `
      <article class="step-card reveal">
        <span class="step-card__num">${escapeHtml(st.num)}</span>
        <h3 class="h3 step-card__title">${escapeHtml(st.title)}</h3>
        <p class="step-card__text">${escapeHtml(st.text)}</p>
      </article>`
    )
    .join("");
}

function renderFaq(data) {
  const box = document.getElementById("faq-list");
  if (!box || !Array.isArray(data.faq?.items)) return;

  box.innerHTML = data.faq.items
    .map(
      (item, idx) => `
      <div class="faq-item">
        <button type="button" class="faq-trigger" aria-expanded="false" aria-controls="faq-panel-${idx}">
          <span class="faq-q">${escapeHtml(item.question)}</span>
          <span class="faq-plus" aria-hidden="true">+</span>
        </button>
        <div class="faq-panel" id="faq-panel-${idx}">
          <div class="faq-panel__inner">
            <p class="faq-answer">${escapeHtml(item.answer)}</p>
          </div>
        </div>
      </div>`
    )
    .join("");

  box.querySelectorAll(".faq-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.contains("is-open");
      box.querySelectorAll(".faq-item.is-open").forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}

function initCopyAddress(data) {
  const btn = document.getElementById("copy-address-btn");
  const label = document.getElementById("copy-address-label");
  if (!btn || !label) return;

  const textToCopy = data.contacts?.addressShort || data.contacts?.address || "ул. Геодезическая, 4/1, Новосибирск";
  let timer = null;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = textToCopy;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    btn.classList.add("is-copied");
    label.textContent = "Скопировано ✓";
    clearTimeout(timer);
    timer = setTimeout(() => {
      btn.classList.remove("is-copied");
      label.textContent = "Скопировать адрес";
    }, 2200);
  });
}

function initLive2GisMap(data) {
  const slot = document.getElementById("map-2gis-widget");
  if (!slot) return;

  const lat = Number(data.contacts?.mapLat) || 54.989858;
  const lon = Number(data.contacts?.mapLon) || 82.903631;
  const club = data.contacts?.clubName || "Фитнес-клуб «Экстрим Фитнес»";
  const addr = data.contacts?.addressShort || "ул. Геодезическая, 4/1";

  if (typeof window.L === "undefined") return;

  // attributionControl: false + custom attribution({ prefix: false }) removes any flag/prefix completely
  const map = window.L.map(slot, {
    center: [lat, lon],
    zoom: 16,
    scrollWheelZoom: false,
    attributionControl: false
  });

  window.L.control.attribution({ prefix: false }).addTo(map);

  window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap"
  }).addTo(map);

  const pinIcon = window.L.divIcon({
    className: "",
    html: '<div class="map-pin"></div>',
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -14]
  });

  window.L.marker([lat, lon], { icon: pinIcon })
    .addTo(map)
    .bindPopup(`<strong>${escapeHtml(club)}</strong><br>${escapeHtml(addr)}`);
}

function initFloatingMobileCta(data) {
  const btn = document.getElementById("floating-cta");
  if (!btn) return;
  if (data.site && data.site.showFloatingCta === false) {
    btn.style.display = "none";
    return;
  }

  const hero = document.querySelector(".hero");
  const contacts = document.getElementById("contacts");
  const cta = document.getElementById("cta");

  const update = () => {
    const y = window.scrollY;
    const pastHero = hero ? y > hero.offsetHeight * 0.75 : y > 420;
    let nearBottom = false;
    if (cta) {
      const r = cta.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.85) nearBottom = true;
    }
    if (contacts) {
      const r = contacts.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9) nearBottom = true;
    }
    btn.classList.toggle("is-visible", pastHero && !nearBottom);
    document.body.classList.toggle("has-floating-cta-visible", pastHero && !nearBottom);
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

/* ---------- Fortune Wheel (Numbers -> Telegram) ---------- */

const DEFAULT_WHEEL_CONFIG = {
  enabled: true,
  autoOpen: true,
  mode: "secret",
  triggerLabel: "Бонус к записи",
  bannerTitle: "Испытайте удачу - получите бонус к тренировкам",
  bannerSubtitle: "Крутите колесо, выпадет ваш счастливый номер - напишите его в Telegram",
  heading: "КОЛЕСО БОНУСОВ",
  subtitle: "Крутите колесо - выпадет ваш счастливый номер. Отправьте его мне в Telegram, и я расскажу, какой бонус за ним скрыт!",
  spinButtonText: "Крутить колесо",
  tgButtonText: "Забрать бонус в Telegram →",
  tgMessage: "Привет, Саша! Я крутила колесо на сайте, мне выпал номер {number} 🎡 Подскажи, какой это бонус?",
  oneSpinPerDevice: true,
  sectors: [
    { num: "1", prize: "Скидка 500 ₽ на первый абонемент", active: true },
    { num: "2", prize: "+2 тренировки в подарок к абонементу на 12 занятий", active: true },
    { num: "3", prize: "Персональный разбор питания на неделю", active: true },
    { num: "4", prize: "Скидка 10% на онлайн-ведение", active: true },
    { num: "5", prize: "Бонус «Приведи подругу»: скидка 1 000 ₽ обеим", active: true },
    { num: "6", prize: "Дополнительный разбор техники на 20 минут", active: true },
    { num: "7", prize: "+1 тренировка в подарок к абонементу на 8 занятий", active: true },
    { num: "8", prize: "Индивидуальный чек-лист домашних разминок", active: true }
  ]
};

function burstWheelConfetti() {
  const colors = [
    getComputedStyle(document.documentElement).getPropertyValue("--ember").trim() || "#EE3F14",
    "#141210",
    "#F4F1EC",
    "#F2B705",
    "#157A62"
  ];
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight * 0.42;

  for (let i = 0; i < 28; i++) {
    const el = document.createElement("span");
    el.className = "wheel-confetti-piece";
    el.style.left = `${cx}px`;
    el.style.top = `${cy}px`;
    el.style.backgroundColor = colors[i % colors.length];
    const angle = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.3;
    const dist = 110 + Math.random() * 190;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist + 140;
    const rot = (Math.random() > 0.5 ? 1 : -1) * (320 + Math.random() * 380);
    el.style.setProperty("--tx", `${tx.toFixed(0)}px`);
    el.style.setProperty("--ty", `${ty.toFixed(0)}px`);
    el.style.setProperty("--rot", `${rot.toFixed(0)}deg`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2500);
  }
}

function renderWheelSvg(svg, sectors) {
  if (!svg || !sectors.length) return;
  const n = sectors.length;
  const cx = 160;
  const cy = 160;
  const r = 142;
  const slice = 360 / n;

  const parts = [];
  // Outer rim
  parts.push(`<circle cx="${cx}" cy="${cy}" r="158" fill="#141210"/>`);
  // Subtle rim dots
  const dotCount = Math.max(16, n * 2);
  for (let d = 0; d < dotCount; d++) {
    const a = ((d * 360) / dotCount - 90) * (Math.PI / 180);
    const dx = cx + 150 * Math.cos(a);
    const dy = cy + 150 * Math.sin(a);
    parts.push(`<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="2.6" fill="${d % 2 === 0 ? "var(--ember)" : "#F4F1EC"}" opacity="0.9"/>`);
  }

  for (let i = 0; i < n; i++) {
    const startDeg = i * slice - 90;
    const endDeg = (i + 1) * slice - 90;
    const startRad = (startDeg * Math.PI) / 180;
    const endRad = (endDeg * Math.PI) / 180;

    const x1 = cx + r * Math.cos(startRad);
    const y1 = cy + r * Math.sin(startRad);
    const x2 = cx + r * Math.cos(endRad);
    const y2 = cy + r * Math.sin(endRad);
    const largeArc = slice > 180 ? 1 : 0;

    let fill;
    let textColor;
    if (n % 2 === 0) {
      if (i % 4 === 0) {
        fill = "var(--ember)";
        textColor = "#FFFFFF";
      } else if (i % 2 === 1) {
        fill = "#141210";
        textColor = "#F4F1EC";
      } else {
        fill = "#F4F1EC";
        textColor = "#141210";
      }
    } else {
      const palette = [
        { bg: "var(--ember)", fg: "#FFFFFF" },
        { bg: "#141210", fg: "#F4F1EC" },
        { bg: "#F4F1EC", fg: "#141210" }
      ];
      const pick = i === n - 1 && n % 3 === 1 ? palette[1] : palette[i % 3];
      fill = pick.bg;
      textColor = pick.fg;
    }

    const dPath = `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
    parts.push(`<path d="${dPath}" fill="${fill}" stroke="rgba(20,18,16,0.14)" stroke-width="1"/>`);

    const midDeg = startDeg + slice / 2;
    const midRad = (midDeg * Math.PI) / 180;
    const textR = n >= 10 ? 102 : 96;
    const tx = cx + textR * Math.cos(midRad);
    const ty = cy + textR * Math.sin(midRad);
    const label = escapeHtml(sectors[i].num || String(i + 1));
    const fontSize = n >= 10 ? 19 : 24;

    parts.push(
      `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="${textColor}" font-family="Montserrat, sans-serif" font-weight="800" font-size="${fontSize}" text-anchor="middle" dominant-baseline="central" transform="rotate(${(midDeg + 90).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)})">${label}</text>`
    );
  }

  // Inner subtle ring
  parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(244,241,236,0.22)" stroke-width="1.5"/>`);
  svg.innerHTML = parts.join("");
}

function initFortuneWheel(data) {
  const cfg = {
    ...DEFAULT_WHEEL_CONFIG,
    ...(data.wheel || {})
  };
  const sectors = Array.isArray(cfg.sectors) && cfg.sectors.length >= 2
    ? cfg.sectors
    : DEFAULT_WHEEL_CONFIG.sectors;

  const fab = document.getElementById("wheel-fab");
  const fabLabel = document.getElementById("wheel-fab-label");
  const banner = document.getElementById("wheel-banner");
  const bannerTitle = document.getElementById("wheel-banner-title");
  const bannerSub = document.getElementById("wheel-banner-sub");
  const bannerBtn = document.getElementById("wheel-banner-btn");
  const modal = document.getElementById("wheel-modal");
  const closeBtn = document.getElementById("wheel-modal-close");
  const titleEl = document.getElementById("wheel-modal-title");
  const subEl = document.getElementById("wheel-modal-sub");
  const svg = document.getElementById("wheel-svg");
  const rotor = document.getElementById("wheel-rotor");
  const hubBtn = document.getElementById("wheel-hub-btn");
  const spinArea = document.getElementById("wheel-spin-area");
  const spinBtn = document.getElementById("wheel-spin-btn");
  const resultBox = document.getElementById("wheel-result");
  const resBadge = document.getElementById("wheel-result-badge");
  const resTitle = document.getElementById("wheel-result-title");
  const resPrize = document.getElementById("wheel-result-prize");
  const resText = document.getElementById("wheel-result-text");
  const tgBtn = document.getElementById("wheel-tg-btn");
  const resetBtn = document.getElementById("wheel-reset-btn");

  if (!modal || !svg || !rotor) return;

  if (cfg.enabled === false) {
    if (fab) fab.hidden = true;
    if (banner) banner.hidden = true;
    return;
  }

  // Show triggers & populate copy
  if (fab) fab.hidden = false;
  if (banner) banner.hidden = false;
  if (bannerTitle && cfg.bannerTitle) bannerTitle.textContent = cfg.bannerTitle;
  if (bannerSub && cfg.bannerSubtitle) bannerSub.textContent = cfg.bannerSubtitle;
  if (titleEl && cfg.heading) titleEl.textContent = cfg.heading;
  if (subEl && cfg.subtitle) subEl.textContent = cfg.subtitle;
  if (spinBtn && cfg.spinButtonText) spinBtn.textContent = cfg.spinButtonText;
  if (tgBtn && cfg.tgButtonText) tgBtn.textContent = cfg.tgButtonText;

  renderWheelSvg(svg, sectors);

  const isPreview = new URLSearchParams(window.location.search).get("preview") === "1";
  const storageKey = isPreview ? "sasha_wheel_preview_v1" : "sasha_wheel_result_v1";
  const oneSpin = cfg.oneSpinPerDevice !== false;
  const tgUser = data.contacts?.telegramUsername || "anisova_sssk";

  let currentRotation = 0;
  let isSpinning = false;
  let savedResult = null;

  if (oneSpin) {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        const matchIdx = sectors.findIndex((s, idx) => (s.num || String(idx + 1)) === parsed.num);
        if (matchIdx >= 0) {
          savedResult = { ...parsed, idx: matchIdx, sector: sectors[matchIdx] };
        }
      }
    } catch {}
  }

  function updateTriggerLabels() {
    if (savedResult) {
      if (fabLabel) fabLabel.textContent = `Ваш номер: № ${savedResult.num}`;
      if (bannerBtn) bannerBtn.textContent = `Ваш номер: № ${savedResult.num} · Открыть →`;
    } else {
      if (fabLabel) fabLabel.textContent = cfg.triggerLabel || "Бонус к записи";
      if (bannerBtn) bannerBtn.textContent = `${cfg.spinButtonText || "Крутить колесо"} →`;
    }
  }

  function renderResultView(sector, idx) {
    const num = sector.num || String(idx + 1);
    const prize = sector.prize || "";
    const isOpenMode = cfg.mode === "open";

    if (resBadge) resBadge.textContent = `№ ${num}`;
    if (resTitle) resTitle.textContent = `Выпал номер ${num}!`;

    if (resPrize) {
      if (isOpenMode && prize) {
        resPrize.textContent = prize;
        resPrize.hidden = false;
      } else {
        resPrize.hidden = true;
      }
    }

    if (resText) {
      resText.textContent = isOpenMode && prize
        ? `Напишите мне в Telegram, чтобы закрепить этот бонус за собой ✨`
        : `Напишите эту цифру мне в Telegram - я расскажу, какой бонус скрыт под номером ${num} ✨`;
    }

    const rawMsg = (cfg.tgMessage || DEFAULT_WHEEL_CONFIG.tgMessage)
      .replace(/\{number\}/g, num)
      .replace(/\{prize\}/g, prize);
    if (tgBtn) tgBtn.href = buildTelegramLink(tgUser, rawMsg);

    if (spinArea) spinArea.hidden = true;
    if (resultBox) resultBox.hidden = false;
    if (hubBtn) hubBtn.disabled = true;

    if (resetBtn) {
      if (isPreview) {
        resetBtn.textContent = "Сбросить тест и покрутить снова";
        resetBtn.hidden = false;
      } else if (!oneSpin) {
        resetBtn.textContent = "Крутить ещё раз";
        resetBtn.hidden = false;
      } else {
        resetBtn.hidden = true;
      }
    }
  }

  function resetToReadyState() {
    savedResult = null;
    try { localStorage.removeItem(storageKey); } catch {}
    if (spinArea) spinArea.hidden = false;
    if (resultBox) resultBox.hidden = true;
    if (spinBtn) {
      spinBtn.disabled = false;
      spinBtn.textContent = cfg.spinButtonText || "Крутить колесо";
    }
    if (hubBtn) hubBtn.disabled = false;
    updateTriggerLabels();
  }

  function setModalOpen(open) {
    modal.classList.toggle("is-open", open);
    modal.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) {
      try { localStorage.setItem(seenKey, "1"); } catch {}
    }
  }

  const seenKey = isPreview ? "sasha_wheel_seen_preview_v1" : "sasha_wheel_seen_v1";

  // Restore saved spin if exists
  if (savedResult) {
    const slice = 360 / sectors.length;
    const targetMod = (360 - ((savedResult.idx * slice + slice / 2) % 360)) % 360;
    currentRotation = targetMod;
    rotor.style.transition = "none";
    rotor.style.transform = `rotate(${currentRotation}deg)`;
    renderResultView(savedResult.sector, savedResult.idx);
  }
  updateTriggerLabels();

  // Auto-open on first visit if enabled and user hasn't seen/spun it yet
  if (cfg.autoOpen !== false && !savedResult) {
    let alreadySeen = false;
    try { alreadySeen = localStorage.getItem(seenKey) === "1"; } catch {}
    if (!alreadySeen) {
      setTimeout(() => {
        if (!modal.classList.contains("is-open")) {
          setModalOpen(true);
          try { localStorage.setItem(seenKey, "1"); } catch {}
        }
      }, 700);
    }
  }

  function spin() {
    if (isSpinning) return;
    if (oneSpin && savedResult) return;

    const candidates = sectors
      .map((s, idx) => ({ s, idx }))
      .filter((x) => x.s.active !== false);
    const pool = candidates.length > 0 ? candidates : sectors.map((s, idx) => ({ s, idx }));
    const pick = pool[Math.floor(Math.random() * pool.length)];

    isSpinning = true;
    if (spinBtn) {
      spinBtn.disabled = true;
      spinBtn.textContent = "Крутим...";
    }
    if (hubBtn) hubBtn.disabled = true;
    if (resultBox) resultBox.hidden = true;

    const slice = 360 / sectors.length;
    const targetMod = (360 - ((pick.idx * slice + slice / 2) % 360)) % 360;
    const jitter = (Math.random() - 0.5) * slice * 0.44;
    const currentMod = ((currentRotation % 360) + 360) % 360;
    const delta = (targetMod - currentMod + 360) % 360;

    currentRotation = currentRotation + 5 * 360 + delta + jitter;
    rotor.style.transition = "transform 4.2s cubic-bezier(0.15, 0.85, 0.2, 1)";
    rotor.style.transform = `rotate(${currentRotation.toFixed(2)}deg)`;

    setTimeout(() => {
      isSpinning = false;
      const num = pick.s.num || String(pick.idx + 1);
      savedResult = { num, idx: pick.idx, sector: pick.s };
      if (oneSpin) {
        try {
          localStorage.setItem(storageKey, JSON.stringify({ num, at: Date.now() }));
        } catch {}
      }
      updateTriggerLabels();
      renderResultView(pick.s, pick.idx);
      burstWheelConfetti();
    }, 4300);
  }

  fab?.addEventListener("click", () => setModalOpen(true));
  bannerBtn?.addEventListener("click", () => setModalOpen(true));
  closeBtn?.addEventListener("click", () => { if (!isSpinning) setModalOpen(false); });
  modal.addEventListener("click", (e) => { if (e.target === modal && !isSpinning) setModalOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open") && !isSpinning) {
      setModalOpen(false);
    }
  });

  spinBtn?.addEventListener("click", spin);
  hubBtn?.addEventListener("click", spin);
  resetBtn?.addEventListener("click", resetToReadyState);
}

async function loadInlineSignature() {
  const slot = document.getElementById("about-signature");
  if (!slot) return;
  try {
    const res = await fetch("assets/signature.svg");
    if (!res.ok) throw new Error("SVG fetch failed");
    slot.innerHTML = await res.text();
  } catch {
    slot.innerHTML = '<img src="assets/signature.svg" alt="Александра" style="filter: brightness(0) invert(1);">';
  }
}

function initHeaderAndMenu() {
  const header = document.getElementById("site-header");
  const burger = document.getElementById("burger-btn");
  const menu = document.getElementById("mobile-menu");

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (!burger || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  burger.addEventListener("click", () => {
    const isOpen = burger.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  menu.querySelectorAll("[data-close-menu]").forEach((el) => {
    el.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) {
      setOpen(false);
    }
  });
}

function initRevealObserver() {
  const nodes = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  nodes.forEach((n) => io.observe(n));
}

async function loadData() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("preview") === "1") {
    const raw = localStorage.getItem("site_alexandra_preview");
    if (raw) {
      try {
        showPreviewBanner();
        return JSON.parse(raw);
      } catch {}
    }
  }

  // On GitHub Pages, fetch latest data.json from raw.githubusercontent.com (no 60/hr API rate limit)
  const gh = detectGitHubInfo();
  if (gh) {
    try {
      const rawRes = await fetch(
        `https://raw.githubusercontent.com/${gh.owner}/${gh.repo}/main/data.json?t=${Date.now()}`,
        { cache: "no-store" }
      );
      if (rawRes.ok) {
        return await rawRes.json();
      }
    } catch {}
  }

  try {
    const res = await fetch(`data.json?v=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to load data.json");
    return await res.json();
  } catch {
    return FALLBACK_DATA;
  }
}

function showPreviewBanner() {
  if (document.getElementById("preview-banner")) return;
  const bar = document.createElement("div");
  bar.id = "preview-banner";
  bar.style.cssText = "position:fixed;bottom:16px;left:16px;z-index:90;background:#141210;color:#F4F1EC;padding:10px 16px;border-radius:100px;font-size:13px;font-weight:600;display:flex;align-items:center;gap:12px;box-shadow:0 8px 24px rgba(0,0,0,0.25);";
  bar.innerHTML = '<span>Режим предпросмотра из админки</span><a href="index.html" style="color:#EE3F14;text-decoration:underline;">Выйти</a>';
  document.body.appendChild(bar);
}

async function init() {
  const data = await loadData();
  applySimpleFields(data);
  initSeasonalEffects(data);
  renderHelp(data);
  renderAboutStats(data);
  renderEducation(data);
  renderPrograms(data);
  renderResultsAndReviews(data);
  renderSteps(data);
  renderFaq(data);
  initCopyAddress(data);
  initLive2GisMap(data);
  initFloatingMobileCta(data);
  initFortuneWheel(data);
  initTelegramDeepLinks();
  loadInlineSignature();
  initHeaderAndMenu();
  initRevealObserver();
}

document.addEventListener("DOMContentLoaded", init);
