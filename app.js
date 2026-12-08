/* =========================================================
   app.js - загрузка data.json, рендер всех 12 блоков и интерактив
   ========================================================= */

const FALLBACK_DATA = {
  theme: "amber",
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
      { num: "01", title: "Фитнес-тренер", subtitle: "Московский институт переподготовки", badge: "ТРЕНИРОВКИ", chips: [] },
      { num: "02", title: "Нутрициология и микронутриенты", subtitle: "", badge: "ПИТАНИЕ", chips: [] },
      { num: "03", title: "Колледж им. Дмитрия Никифорова", subtitle: "", badge: "ПОДГОТОВКА", chips: [] },
      { num: "04", title: "Курсы", subtitle: "", badge: "СПЕЦИАЛИЗАЦИЯ", chips: ["Работа с позвоночником и осанкой", "Баночный массаж", "Фасциальный массаж"] }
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
        period: "",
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
        period: "",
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
        period: "в месяц",
        buttonText: "Записаться",
        tgMessage: "Привет! Интересует онлайн-ведение ✨"
      }
    ],
    combo: {
      badge: "ПАКЕТ",
      title: "АБОНЕМЕНТ НА 8 ТРЕНИРОВОК",
      subtitle: "8 000 ₽ · индивидуальный подход к вам",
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

function buildTelegramLink(username, message) {
  const clean = (username || "anisova_sssk").replace(/^@/, "").trim();
  const base = `https://t.me/${clean}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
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
    if (val) el.setAttribute("src", val);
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

  list.innerHTML = data.education.items
    .map((item, idx) => {
      const num = item.num || String(idx + 1).padStart(2, "0");
      const hasSub = Boolean(item.subtitle && item.subtitle.trim());
      const hasChips = Array.isArray(item.chips) && item.chips.length > 0;
      const centeredClass = !hasSub && !hasChips ? " edu-row--centered" : "";

      const chipsHtml = hasChips
        ? `<div class="edu-row__chips">${item.chips
            .map((ch) => `<span class="edu-chip">${escapeHtml(ch)}</span>`)
            .join("")}</div>`
        : "";

      return `
      <div class="edu-row${centeredClass}">
        <span class="edu-row__num">${escapeHtml(num)}</span>
        <div class="edu-row__body">
          <h3 class="edu-row__title">${escapeHtml(item.title)}</h3>
          ${hasSub ? `<p class="edu-row__sub">${escapeHtml(item.subtitle)}</p>` : ""}
          ${chipsHtml}
        </div>
        ${item.badge ? `<span class="edu-row__cat">${escapeHtml(item.badge)}</span>` : ""}
      </div>`;
    })
    .join("");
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

        return `
        <article class="prog-card${featured ? " prog-card--featured" : ""} reveal">
          <div class="prog-card__top">
            ${card.badge ? `<span class="tag tag--accent-deep">${escapeHtml(card.badge)}</span>` : ""}
            <h3 class="h3 prog-card__title">${escapeHtml(card.title)}</h3>
            ${card.subtitle ? `<p class="prog-card__sub">${escapeHtml(card.subtitle)}</p>` : ""}
          </div>
          <ul class="prog-card__list">${featuresHtml}</ul>
          <div class="prog-card__bottom">
            <div class="prog-card__price-row">
              <span class="prog-card__price">${escapeHtml(card.price)}</span>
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
    comboEl.innerHTML = `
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
  const photosWrap = document.getElementById("results-photos");
  const photos = Array.isArray(data.results?.photos) ? data.results.photos : [];

  if (photosWrap) {
    photosWrap.innerHTML = photos
      .map(
        (ph, idx) => `
        <button type="button" class="result-photo-btn" data-lightbox-index="${idx}" aria-label="Открыть фото ${idx + 1} крупно">
          <img src="${escapeHtml(ph.src)}" alt="${escapeHtml(ph.alt || `Результат ${idx + 1}`)}" loading="lazy">
        </button>`
      )
      .join("");
  }

  initLightbox(photos);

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

  // Mouse drag support on desktop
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

function initLightbox(photos) {
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  const counter = document.getElementById("lightbox-counter");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  if (!lb || !img || photos.length === 0) return;

  let index = 0;

  function show(idx) {
    index = (idx + photos.length) % photos.length;
    img.src = photos[index].src;
    img.alt = photos[index].alt || "";
    if (counter) counter.textContent = `${index + 1} / ${photos.length}`;
  }

  function open(idx) {
    show(idx);
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function close() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      open(Number(btn.getAttribute("data-lightbox-index")));
    });
  });

  closeBtn?.addEventListener("click", close);
  prevBtn?.addEventListener("click", () => show(index - 1));
  nextBtn?.addEventListener("click", () => show(index + 1));

  lb.addEventListener("click", (e) => {
    if (e.target === lb) close();
  });

  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });

  // Touch swipe inside lightbox
  let touchX = 0;
  lb.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) show(dx > 0 ? index - 1 : index + 1);
  }, { passive: true });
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

  // Clean interactive map (Leaflet + OSM Russian tiles, no empty widgets or API keys)
  // Static 2GIS image remains underneath as instant fallback if offline
  if (typeof window.L === "undefined") return;

  const map = window.L.map(slot, {
    center: [lat, lon],
    zoom: 16,
    scrollWheelZoom: false
  });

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
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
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
  loadInlineSignature();
  initHeaderAndMenu();
  initRevealObserver();
}

document.addEventListener("DOMContentLoaded", init);
