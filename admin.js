/* =========================================================
   admin.js - редактор сайта с автосжатием фото и GitHub API
   ========================================================= */

const STORAGE_KEYS = {
  token: "site_alexandra_gh_token",
  repo: "site_alexandra_gh_repo",
  branch: "site_alexandra_gh_branch",
  preview: "site_alexandra_preview"
};

const DEFAULT_WHEEL = {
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

function ensureWheelDefaults(obj) {
  if (!obj.wheel || typeof obj.wheel !== "object") {
    obj.wheel = JSON.parse(JSON.stringify(DEFAULT_WHEEL));
    return;
  }
  Object.keys(DEFAULT_WHEEL).forEach((k) => {
    if (obj.wheel[k] === undefined) {
      obj.wheel[k] = JSON.parse(JSON.stringify(DEFAULT_WHEEL[k]));
    }
  });
  if (!Array.isArray(obj.wheel.sectors) || obj.wheel.sectors.length === 0) {
    obj.wheel.sectors = JSON.parse(JSON.stringify(DEFAULT_WHEEL.sectors));
  }
}

let state = null;
let mode = "local"; // "github" | "local"
let ghConfig = { token: "", repo: "", branch: "main" };
let pendingUploads = {}; // { "hero.photo": { filename, base64, dataUrl, sizeKb } }
let isDirty = false;

function detectGitHubRepo() {
  const host = window.location.hostname;
  if (host.endsWith(".github.io")) {
    const owner = host.replace(/\.github\.io$/, "");
    const parts = window.location.pathname.split("/").filter(Boolean);
    const repo = parts.length > 1 ? parts[0] : `${owner}.github.io`;
    return `${owner}/${repo}`;
  }
  return "";
}

function parseMagicHash() {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash) return false;
  const params = new URLSearchParams(hash);
  const token = params.get("token");
  if (!token) return false;
  const repo = params.get("repo") || detectGitHubRepo() || localStorage.getItem(STORAGE_KEYS.repo) || "";
  const branch = params.get("branch") || "main";
  localStorage.setItem(STORAGE_KEYS.token, token.trim());
  if (repo) localStorage.setItem(STORAGE_KEYS.repo, repo.trim());
  localStorage.setItem(STORAGE_KEYS.branch, branch.trim());
  // Immediately remove secret token from URL bar
  history.replaceState(null, "", window.location.pathname + window.location.search);
  return true;
}

function setByPath(obj, path, value) {
  const keys = path.split(".");
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    if (!cur[keys[i]] || typeof cur[keys[i]] !== "object") cur[keys[i]] = {};
    cur = cur[keys[i]];
  }
  cur[keys[keys.length - 1]] = value;
}

function getByPath(obj, path) {
  return path.split(".").reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : ""), obj);
}

function markDirty() {
  isDirty = true;
  setStatus("Есть несохранённые правки", "is-dirty");
}

function setStatus(text, cls = "") {
  const el = document.getElementById("save-status");
  if (!el) return;
  el.textContent = text;
  el.className = `save-status ${cls}`.trim();
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

function base64ToUtf8(b64) {
  const clean = b64.replace(/\s+/g, "");
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new TextDecoder("utf-8").decode(bytes);
}

async function ghRequest(path, options = {}) {
  const url = `https://api.github.com/repos/${ghConfig.repo}/${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${ghConfig.token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Ошибка GitHub (${res.status}): ${errText.slice(0, 140)}`);
  }
  return res.json();
}

async function loadDataFromSource() {
  if (mode === "github") {
    const file = await ghRequest(`contents/data.json?ref=${encodeURIComponent(ghConfig.branch)}`);
    return JSON.parse(base64ToUtf8(file.content));
  }
  const savedPreview = localStorage.getItem(STORAGE_KEYS.preview);
  if (savedPreview) {
    try {
      return JSON.parse(savedPreview);
    } catch {}
  }
  const res = await fetch(`data.json?v=${Date.now()}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Не удалось загрузить data.json");
  return res.json();
}

async function putGitHubFile(filePath, base64Content, commitMessage) {
  let sha = undefined;
  try {
    const existing = await ghRequest(`contents/${filePath}?ref=${encodeURIComponent(ghConfig.branch)}`);
    sha = existing.sha;
  } catch {
    // New file - no sha needed
  }
  return ghRequest(`contents/${filePath}`, {
    method: "PUT",
    body: JSON.stringify({
      message: commitMessage,
      content: base64Content,
      branch: ghConfig.branch,
      ...(sha ? { sha } : {})
    })
  });
}

/* ---------- Image compression directly in browser ---------- */

function compressImageFile(file, maxSide = 1400, quality = 0.84) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Не удалось прочитать файл"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Неподдерживаемый формат фото"));
      img.onload = () => {
        let w = img.naturalWidth;
        let h = img.naturalHeight;
        if (Math.max(w, h) > maxSide) {
          const scale = maxSide / Math.max(w, h);
          w = Math.round(w * scale);
          h = Math.round(h * scale);
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#F4F1EC";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        const base64 = dataUrl.split(",")[1];
        const sizeKb = Math.round((base64.length * 3) / 4 / 1024);
        resolve({ dataUrl, base64, sizeKb, w, h });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/* ---------- Render Editors ---------- */

function renderAllEditors() {
  ensureWheelDefaults(state);

  // Simple bound inputs
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const path = el.getAttribute("data-bind");
    el.value = getByPath(state, path) ?? "";
  });

  // Theme buttons
  document.querySelectorAll("[data-theme-val]").forEach((btn) => {
    btn.classList.toggle("is-selected", btn.getAttribute("data-theme-val") === (state.theme || "amber"));
  });

  // Floating CTA checkbox
  const floatCb = document.getElementById("f-floating-cta");
  if (floatCb) floatCb.checked = state.site?.showFloatingCta !== false;

  // Season & promo banner controls
  if (!state.season) state.season = { effect: "none", bannerEnabled: false, bannerText: "" };
  const seasonSel = document.getElementById("f-season-effect");
  if (seasonSel) seasonSel.value = state.season.effect || "none";
  const bannerCb = document.getElementById("f-banner-enabled");
  if (bannerCb) bannerCb.checked = Boolean(state.season.bannerEnabled);

  // Wheel controls
  const wheelEnCb = document.getElementById("f-wheel-enabled");
  if (wheelEnCb) wheelEnCb.checked = state.wheel.enabled !== false;
  const wheelAutoCb = document.getElementById("f-wheel-autoopen");
  if (wheelAutoCb) wheelAutoCb.checked = state.wheel.autoOpen !== false;
  const wheelModeSel = document.getElementById("f-wheel-mode");
  if (wheelModeSel) wheelModeSel.value = state.wheel.mode === "open" ? "open" : "secret";
  const wheelOneSpinCb = document.getElementById("f-wheel-onespin");
  if (wheelOneSpinCb) wheelOneSpinCb.checked = state.wheel.oneSpinPerDevice !== false;

  // Combo discount checkbox
  const comboDiscCb = document.getElementById("f-combo-discount");
  if (comboDiscCb) comboDiscCb.checked = Boolean(state.programs?.combo?.discountEnabled);

  renderHelpEditor();
  renderStatsEditor();
  renderEducationEditor();
  renderProgramsEditor();
  renderPhotosEditor();
  renderReviewsEditor();
  renderFaqEditor();
  renderWheelEditor();
}

function renderHelpEditor() {
  const wrap = document.getElementById("help-editor");
  if (!wrap) return;
  const items = state.help?.items || [];
  wrap.innerHTML = items.map((item, i) => `
    <div class="item-box">
      <div class="grid-2">
        <label class="field">
          <span class="field__label">Карточка ${i + 1} - заголовок</span>
          <input type="text" class="field__input" data-help-idx="${i}" data-help-key="title" value="${escAttr(item.title)}">
        </label>
        <label class="field">
          <span class="field__label">Подпись</span>
          <input type="text" class="field__input" data-help-idx="${i}" data-help-key="text" value="${escAttr(item.text)}">
        </label>
      </div>
    </div>
  `).join("");

  wrap.querySelectorAll("[data-help-idx]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const idx = Number(inp.getAttribute("data-help-idx"));
      const key = inp.getAttribute("data-help-key");
      state.help.items[idx][key] = inp.value;
      markDirty();
    });
  });
}

function renderStatsEditor() {
  const wrap = document.getElementById("stats-editor");
  if (!wrap) return;
  const stats = state.about?.stats || [];
  wrap.innerHTML = stats.map((st, i) => `
    <div class="item-box">
      <label class="field">
        <span class="field__label">Цифра ${i + 1}</span>
        <input type="text" class="field__input" data-stat-idx="${i}" data-stat-key="value" value="${escAttr(st.value)}">
      </label>
      <label class="field">
        <span class="field__label">Подпись</span>
        <input type="text" class="field__input" data-stat-idx="${i}" data-stat-key="label" value="${escAttr(st.label)}">
      </label>
    </div>
  `).join("");

  wrap.querySelectorAll("[data-stat-idx]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const idx = Number(inp.getAttribute("data-stat-idx"));
      const key = inp.getAttribute("data-stat-key");
      state.about.stats[idx][key] = inp.value;
      markDirty();
    });
  });
}

function renderEducationEditor() {
  const wrap = document.getElementById("edu-editor");
  if (!wrap) return;
  const items = state.education?.items || [];
  wrap.innerHTML = items.map((item, i) => {
    const photoKey = `education.items.${i}.docPhoto`;
    const pending = pendingUploads[photoKey];
    const currentSrc = pending ? pending.dataUrl : (item.docPhoto || "");
    const hasPhoto = Boolean(currentSrc);
    const statusHtml = pending
      ? `<span class="photo-slot__status">Готово к загрузке (${pending.sizeKb} КБ) ✓</span>`
      : hasPhoto
        ? `<span class="photo-slot__status">Фото добавлено ✓</span>`
        : `<span style="font-size:12px;color:var(--ink-60);">Пока не загружено - на сайте рамка скрыта</span>`;

    return `
    <div class="item-box">
      <div class="item-box__head">
        <span class="item-box__title">Пункт ${String(i + 1).padStart(2, "0")}</span>
        <div class="item-box__actions">
          <button type="button" class="btn btn--danger" data-edu-del="${i}">Удалить</button>
        </div>
      </div>
      <div class="grid-2">
        <label class="field">
          <span class="field__label">Название</span>
          <input type="text" class="field__input" data-edu-idx="${i}" data-edu-key="title" value="${escAttr(item.title)}">
        </label>
        <label class="field">
          <span class="field__label">Тег справа (например: ТРЕНИРОВКИ)</span>
          <input type="text" class="field__input" data-edu-idx="${i}" data-edu-key="badge" value="${escAttr(item.badge)}">
        </label>
      </div>
      <label class="field">
        <span class="field__label">Учебное заведение / подпись (можно оставить пустым)</span>
        <input type="text" class="field__input" data-edu-idx="${i}" data-edu-key="subtitle" value="${escAttr(item.subtitle)}">
      </label>
      <label class="field">
        <span class="field__label">Теги-направления через запятую (если есть)</span>
        <input type="text" class="field__input" data-edu-idx="${i}" data-edu-key="chips" value="${escAttr((item.chips || []).join(", "))}">
      </label>
      <div class="photo-slot" style="background:var(--card);">
        ${hasPhoto ? `<img src="${escAttr(currentSrc)}" alt="Документ ${i + 1}" class="photo-slot__thumb" style="width:84px;height:64px;">` : ""}
        <div class="photo-slot__info">
          <span class="photo-slot__name">Фото документа / сертификата (по желанию)</span>
          ${statusHtml}
          <div class="field__row">
            <label class="file-label">
              <span>${hasPhoto ? "Заменить фото" : "Загрузить фото корочки"}</span>
              <input type="file" accept="image/*" data-edu-photo-idx="${i}">
            </label>
            ${hasPhoto ? `<button type="button" class="btn btn--danger" data-edu-photo-clear="${i}">Убрать фото</button>` : ""}
          </div>
        </div>
      </div>
    </div>`;
  }).join("");

  wrap.querySelectorAll("[data-edu-idx]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const idx = Number(inp.getAttribute("data-edu-idx"));
      const key = inp.getAttribute("data-edu-key");
      if (key === "chips") {
        state.education.items[idx].chips = inp.value
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
      } else {
        state.education.items[idx][key] = inp.value;
      }
      markDirty();
    });
  });

  wrap.querySelectorAll("[data-edu-photo-idx]").forEach((input) => {
    input.addEventListener("change", async () => {
      const file = input.files?.[0];
      if (!file) return;
      const idx = Number(input.getAttribute("data-edu-photo-idx"));
      const key = `education.items.${idx}.docPhoto`;
      setStatus("Сжимаем фото документа...", "is-dirty");
      try {
        const res = await compressImageFile(file);
        const filename = `assets/edu-doc-${idx + 1}-${Date.now()}.jpg`;
        pendingUploads[key] = {
          filename,
          base64: res.base64,
          dataUrl: res.dataUrl,
          sizeKb: res.sizeKb
        };
        if (mode === "local") {
          state.education.items[idx].docPhoto = res.dataUrl;
        }
        renderEducationEditor();
        markDirty();
      } catch (err) {
        setStatus(err.message || "Не удалось обработать фото", "is-err");
      }
    });
  });

  wrap.querySelectorAll("[data-edu-photo-clear]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-edu-photo-clear"));
      const key = `education.items.${idx}.docPhoto`;
      delete pendingUploads[key];
      state.education.items[idx].docPhoto = "";
      renderEducationEditor();
      markDirty();
    });
  });

  wrap.querySelectorAll("[data-edu-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-edu-del"));
      state.education.items.splice(idx, 1);
      state.education.items.forEach((it, k) => { it.num = String(k + 1).padStart(2, "0"); });
      renderEducationEditor();
      markDirty();
    });
  });
}

function renderProgramsEditor() {
  const wrap = document.getElementById("programs-editor");
  if (!wrap) return;
  const cards = state.programs?.cards || [];
  wrap.innerHTML = cards.map((card, i) => `
    <div class="item-box">
      <div class="item-box__head">
        <span class="item-box__title">Тариф ${i + 1}: ${escHtml(card.title)}</span>
        <label class="checkbox-row">
          <input type="checkbox" data-prog-idx="${i}" data-prog-key="featured" ${card.featured ? "checked" : ""}>
          <span>Тёмная акцентная карточка</span>
        </label>
      </div>
      <div class="grid-2">
        <label class="field">
          <span class="field__label">Название</span>
          <input type="text" class="field__input" data-prog-idx="${i}" data-prog-key="title" value="${escAttr(card.title)}">
        </label>
        <label class="field">
          <span class="field__label">Бейдж внутри (например: ХИТ)</span>
          <input type="text" class="field__input" data-prog-idx="${i}" data-prog-key="badge" value="${escAttr(card.badge)}">
        </label>
        <label class="field">
          <span class="field__label">Цена</span>
          <input type="text" class="field__input" data-prog-idx="${i}" data-prog-key="price" value="${escAttr(card.price)}">
        </label>
        <label class="field">
          <span class="field__label">Старая цена (зачёркнутая, по желанию)</span>
          <input type="text" class="field__input" data-prog-idx="${i}" data-prog-key="oldPrice" value="${escAttr(card.oldPrice)}" placeholder="Например: 12 000 ₽">
        </label>
        <label class="field">
          <span class="field__label">Период рядом с ценой (например: в месяц)</span>
          <input type="text" class="field__input" data-prog-idx="${i}" data-prog-key="period" value="${escAttr(card.period)}">
        </label>
        <label class="field">
          <span class="field__label">Текст кнопки</span>
          <input type="text" class="field__input" data-prog-idx="${i}" data-prog-key="buttonText" value="${escAttr(card.buttonText)}">
        </label>
      </div>
      <div class="note-box" style="display:flex;flex-direction:column;gap:10px;">
        <label class="checkbox-row">
          <input type="checkbox" data-prog-idx="${i}" data-prog-key="discountEnabled" ${card.discountEnabled ? "checked" : ""}>
          <span>Показать наклонную плашку скидки поверх карточки</span>
        </label>
        <label class="field">
          <span class="field__label">Текст и величина скидки (как на главном фото)</span>
          <input type="text" class="field__input" data-prog-idx="${i}" data-prog-key="discountText" value="${escAttr(card.discountText)}" placeholder="Например: -20% ДО 8 МАРТА или СКИДКА 1 500 ₽">
        </label>
      </div>
      <label class="field">
        <span class="field__label">Короткое описание</span>
        <input type="text" class="field__input" data-prog-idx="${i}" data-prog-key="subtitle" value="${escAttr(card.subtitle)}">
      </label>
      <label class="field">
        <span class="field__label">Что входит (каждый пункт с новой строки)</span>
        <textarea class="field__textarea" data-prog-idx="${i}" data-prog-key="features">${escHtml((card.features || []).join("\n"))}</textarea>
      </label>
      <label class="field">
        <span class="field__label">Автосообщение в Telegram</span>
        <input type="text" class="field__input" data-prog-idx="${i}" data-prog-key="tgMessage" value="${escAttr(card.tgMessage)}">
      </label>
    </div>
  `).join("");

  wrap.querySelectorAll("[data-prog-idx]").forEach((inp) => {
    const evt = inp.type === "checkbox" ? "change" : "input";
    inp.addEventListener(evt, () => {
      const idx = Number(inp.getAttribute("data-prog-idx"));
      const key = inp.getAttribute("data-prog-key");
      if (key === "featured" || key === "discountEnabled") {
        state.programs.cards[idx][key] = inp.checked;
      } else if (key === "features") {
        state.programs.cards[idx].features = inp.value
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
      } else {
        state.programs.cards[idx][key] = inp.value;
      }
      markDirty();
    });
  });
}

function renderPhotosEditor() {
  const trainerWrap = document.getElementById("trainer-photos-editor");
  const resultWrap = document.getElementById("result-photos-editor");

  if (trainerWrap) {
    const trainerSlots = [
      { key: "hero.photo", label: "Фото на первом экране", src: state.hero?.photo || "" },
      { key: "about.photo", label: "Фото в блоке «Обо мне»", src: state.about?.photo || "" }
    ];

    trainerWrap.innerHTML = trainerSlots.map((slot) => {
      const pending = pendingUploads[slot.key];
      const thumbSrc = pending ? pending.dataUrl : slot.src;
      const statusHtml = pending
        ? `<span class="photo-slot__status">Готово к загрузке (${pending.sizeKb} КБ) ✓</span>`
        : "";
      return `
        <div class="photo-slot">
          <img src="${escAttr(thumbSrc)}" alt="${escAttr(slot.label)}" class="photo-slot__thumb">
          <div class="photo-slot__info">
            <span class="photo-slot__name">${escHtml(slot.label)}</span>
            ${statusHtml}
            <label class="file-label">
              <span>Заменить фото</span>
              <input type="file" accept="image/*" data-photo-key="${escAttr(slot.key)}">
            </label>
          </div>
        </div>`;
    }).join("");

    trainerWrap.querySelectorAll("[data-photo-key]").forEach((input) => {
      input.addEventListener("change", async () => {
        const file = input.files?.[0];
        if (!file) return;
        const key = input.getAttribute("data-photo-key");
        setStatus("Сжимаем фото...", "is-dirty");
        try {
          const res = await compressImageFile(file);
          const safeSlot = key.replace(/[^a-z0-9]+/gi, "-");
          const filename = `assets/photo-${safeSlot}-${Date.now()}.jpg`;
          pendingUploads[key] = { filename, base64: res.base64, dataUrl: res.dataUrl, sizeKb: res.sizeKb };
          if (mode === "local") setByPath(state, key, res.dataUrl);
          renderPhotosEditor();
          markDirty();
        } catch (err) {
          setStatus(err.message || "Не удалось обработать фото", "is-err");
        }
      });
    });
  }

  if (resultWrap) {
    const photos = state.results?.photos || [];
    resultWrap.innerHTML = photos.map((ph, idx) => {
      const pending = ph._pending;
      const thumbSrc = pending ? pending.dataUrl : (ph.src || "");
      const statusHtml = pending
        ? `<span class="photo-slot__status">Готово к загрузке (${pending.sizeKb} КБ) ✓</span>`
        : "";
      return `
        <div class="photo-slot">
          <img src="${escAttr(thumbSrc)}" alt="Результат ${idx + 1}" class="photo-slot__thumb">
          <div class="photo-slot__info">
            <div class="item-box__head">
              <span class="photo-slot__name">Фото результата ${idx + 1}</span>
              <div class="item-box__actions">
                <button type="button" class="icon-btn" data-res-move="${idx}" data-dir="-1" ${idx === 0 ? "disabled" : ""} title="Раньше">←</button>
                <button type="button" class="icon-btn" data-res-move="${idx}" data-dir="1" ${idx === photos.length - 1 ? "disabled" : ""} title="Позже">→</button>
              </div>
            </div>
            ${statusHtml}
            <div class="field__row">
              <label class="file-label">
                <span>Заменить</span>
                <input type="file" accept="image/*" data-res-replace="${idx}">
              </label>
              <button type="button" class="btn btn--danger" data-res-del="${idx}" ${photos.length <= 1 ? "disabled" : ""}>Удалить</button>
            </div>
          </div>
        </div>`;
    }).join("");

    resultWrap.querySelectorAll("[data-res-replace]").forEach((input) => {
      input.addEventListener("change", async () => {
        const file = input.files?.[0];
        if (!file) return;
        const idx = Number(input.getAttribute("data-res-replace"));
        setStatus("Сжимаем фото...", "is-dirty");
        try {
          const res = await compressImageFile(file);
          const filename = `assets/result-${Date.now()}-${idx + 1}.jpg`;
          state.results.photos[idx]._pending = { filename, base64: res.base64, dataUrl: res.dataUrl, sizeKb: res.sizeKb };
          if (mode === "local") state.results.photos[idx].src = res.dataUrl;
          renderPhotosEditor();
          markDirty();
        } catch (err) {
          setStatus(err.message || "Не удалось обработать фото", "is-err");
        }
      });
    });

    resultWrap.querySelectorAll("[data-res-move]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-res-move"));
        const target = idx + Number(btn.getAttribute("data-dir"));
        const arr = state.results.photos;
        if (target < 0 || target >= arr.length) return;
        [arr[idx], arr[target]] = [arr[target], arr[idx]];
        renderPhotosEditor();
        markDirty();
      });
    });

    resultWrap.querySelectorAll("[data-res-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-res-del"));
        if (state.results.photos.length <= 1) return;
        state.results.photos.splice(idx, 1);
        renderPhotosEditor();
        markDirty();
      });
    });
  }
}

function renderReviewsEditor() {
  const wrap = document.getElementById("reviews-editor");
  if (!wrap) return;
  const reviews = state.results?.reviews || [];
  wrap.innerHTML = reviews.map((rev, i) => `
    <div class="item-box">
      <div class="item-box__head">
        <span class="item-box__title">Отзыв ${i + 1}</span>
        <div class="item-box__actions">
          <button type="button" class="icon-btn" data-rev-move="${i}" data-dir="-1" ${i === 0 ? "disabled" : ""} title="Выше">↑</button>
          <button type="button" class="icon-btn" data-rev-move="${i}" data-dir="1" ${i === reviews.length - 1 ? "disabled" : ""} title="Ниже">↓</button>
          <button type="button" class="btn btn--danger" data-rev-del="${i}">Удалить</button>
        </div>
      </div>
      <label class="field">
        <span class="field__label">Текст отзыва</span>
        <textarea class="field__textarea" data-rev-idx="${i}" data-rev-key="text">${escHtml(rev.text)}</textarea>
      </label>
      <label class="field">
        <span class="field__label">Ник или имя автора</span>
        <input type="text" class="field__input" data-rev-idx="${i}" data-rev-key="author" value="${escAttr(rev.author)}" placeholder="@nickname">
      </label>
    </div>
  `).join("");

  wrap.querySelectorAll("[data-rev-idx]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const idx = Number(inp.getAttribute("data-rev-idx"));
      const key = inp.getAttribute("data-rev-key");
      state.results.reviews[idx][key] = inp.value;
      markDirty();
    });
  });

  wrap.querySelectorAll("[data-rev-move]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-rev-move"));
      const dir = Number(btn.getAttribute("data-dir"));
      const target = idx + dir;
      if (target < 0 || target >= state.results.reviews.length) return;
      const arr = state.results.reviews;
      [arr[idx], arr[target]] = [arr[target], arr[idx]];
      renderReviewsEditor();
      markDirty();
    });
  });

  wrap.querySelectorAll("[data-rev-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-rev-del"));
      state.results.reviews.splice(idx, 1);
      renderReviewsEditor();
      markDirty();
    });
  });
}

function renderFaqEditor() {
  const wrap = document.getElementById("faq-editor");
  if (!wrap) return;
  const items = state.faq?.items || [];
  wrap.innerHTML = items.map((item, i) => `
    <div class="item-box">
      <div class="item-box__head">
        <span class="item-box__title">Вопрос ${i + 1}</span>
        <div class="item-box__actions">
          <button type="button" class="icon-btn" data-faq-move="${i}" data-dir="-1" ${i === 0 ? "disabled" : ""} title="Выше">↑</button>
          <button type="button" class="icon-btn" data-faq-move="${i}" data-dir="1" ${i === items.length - 1 ? "disabled" : ""} title="Ниже">↓</button>
          <button type="button" class="btn btn--danger" data-faq-del="${i}">Удалить</button>
        </div>
      </div>
      <label class="field">
        <span class="field__label">Вопрос</span>
        <input type="text" class="field__input" data-faq-idx="${i}" data-faq-key="question" value="${escAttr(item.question)}">
      </label>
      <label class="field">
        <span class="field__label">Ответ</span>
        <textarea class="field__textarea" data-faq-idx="${i}" data-faq-key="answer">${escHtml(item.answer)}</textarea>
      </label>
    </div>
  `).join("");

  wrap.querySelectorAll("[data-faq-idx]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const idx = Number(inp.getAttribute("data-faq-idx"));
      const key = inp.getAttribute("data-faq-key");
      state.faq.items[idx][key] = inp.value;
      markDirty();
    });
  });

  wrap.querySelectorAll("[data-faq-move]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-faq-move"));
      const dir = Number(btn.getAttribute("data-dir"));
      const target = idx + dir;
      if (target < 0 || target >= state.faq.items.length) return;
      const arr = state.faq.items;
      [arr[idx], arr[target]] = [arr[target], arr[idx]];
      renderFaqEditor();
      markDirty();
    });
  });

  wrap.querySelectorAll("[data-faq-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-faq-del"));
      state.faq.items.splice(idx, 1);
      renderFaqEditor();
      markDirty();
    });
  });
}

function renderWheelCheatsheet() {
  const sheet = document.getElementById("wheel-cheatsheet");
  if (!sheet) return;
  const sectors = state.wheel?.sectors || [];
  sheet.innerHTML = sectors.map((sec, i) => `
    <div class="cheatsheet__row${sec.active === false ? " is-muted" : ""}">
      <span class="cheatsheet__num">${escHtml(sec.num || String(i + 1))}</span>
      <span>${escHtml(sec.prize || "Бонус не заполнен")}${sec.active === false ? " (не выпадает)" : ""}</span>
    </div>
  `).join("");
}

function renderWheelEditor() {
  ensureWheelDefaults(state);
  renderWheelCheatsheet();

  const wrap = document.getElementById("wheel-sectors-editor");
  if (!wrap) return;
  const sectors = state.wheel.sectors || [];

  wrap.innerHTML = sectors.map((sec, i) => `
    <div class="item-box">
      <div class="item-box__head">
        <span class="item-box__title">Сектор ${i + 1}</span>
        <div class="item-box__actions">
          <button type="button" class="btn btn--danger" data-wheel-del="${i}" ${sectors.length <= 4 ? "disabled" : ""}>Удалить</button>
        </div>
      </div>
      <div class="grid-2">
        <label class="field">
          <span class="field__label">Цифра на колесе</span>
          <input type="text" class="field__input" data-wheel-idx="${i}" data-wheel-key="num" value="${escAttr(sec.num)}" placeholder="${i + 1}">
        </label>
        <label class="field">
          <span class="field__label">Какой бонус за этим номером</span>
          <input type="text" class="field__input" data-wheel-idx="${i}" data-wheel-key="prize" value="${escAttr(sec.prize)}" placeholder="Например: +2 тренировки в подарок">
        </label>
      </div>
      <label class="checkbox-row">
        <input type="checkbox" data-wheel-active="${i}" ${sec.active !== false ? "checked" : ""}>
        <span>Может выпадать при вращении</span>
      </label>
    </div>
  `).join("");

  wrap.querySelectorAll("[data-wheel-idx]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const idx = Number(inp.getAttribute("data-wheel-idx"));
      const key = inp.getAttribute("data-wheel-key");
      state.wheel.sectors[idx][key] = inp.value;
      renderWheelCheatsheet();
      markDirty();
    });
  });

  wrap.querySelectorAll("[data-wheel-active]").forEach((cb) => {
    cb.addEventListener("change", () => {
      const idx = Number(cb.getAttribute("data-wheel-active"));
      state.wheel.sectors[idx].active = cb.checked;
      renderWheelCheatsheet();
      markDirty();
    });
  });

  wrap.querySelectorAll("[data-wheel-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-wheel-del"));
      if (state.wheel.sectors.length <= 4) return;
      state.wheel.sectors.splice(idx, 1);
      renderWheelEditor();
      markDirty();
    });
  });
}

function escHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escAttr(str) {
  return escHtml(str).replace(/"/g, "&quot;");
}

/* ---------- Save & Publish ---------- */

function buildCleanStateForSave() {
  const clean = JSON.parse(JSON.stringify(state));
  if (Array.isArray(clean.results?.photos)) {
    clean.results.photos.forEach((ph) => { delete ph._pending; });
  }
  return clean;
}

function savePreviewToStorage() {
  try {
    const clean = buildCleanStateForSave();
    // Preserve pending dataUrls for preview
    if (Array.isArray(state.results?.photos)) {
      state.results.photos.forEach((ph, idx) => {
        if (ph._pending?.dataUrl && clean.results.photos[idx]) {
          clean.results.photos[idx].src = ph._pending.dataUrl;
        }
      });
    }
    Object.entries(pendingUploads).forEach(([key, item]) => {
      if (item?.dataUrl) setByPath(clean, key, item.dataUrl);
    });
    localStorage.setItem(STORAGE_KEYS.preview, JSON.stringify(clean));
    return true;
  } catch {
    setStatus("Фото слишком большие для локального предпросмотра - опубликуй на сайт", "is-err");
    return false;
  }
}

function downloadJsonFile() {
  const clean = buildCleanStateForSave();
  const blob = new Blob([JSON.stringify(clean, null, 2)], { type: "application/json;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "data.json";
  a.click();
  URL.revokeObjectURL(a.href);
}

async function publishChanges() {
  const btn = document.getElementById("publish-btn");

  // Sync social URLs from usernames automatically
  const tg = (state.contacts?.telegramUsername || "").replace(/^@/, "").trim();
  const ig = (state.contacts?.instagramUsername || "").replace(/^@/, "").trim();
  if (tg) state.contacts.telegramUrl = `https://t.me/${tg}`;
  if (ig) state.contacts.instagramUrl = `https://instagram.com/${ig}`;

  if (mode === "local") {
    savePreviewToStorage();
    downloadJsonFile();
    isDirty = false;
    setStatus("Сохранено для предпросмотра и скачан файл data.json ✓", "is-ok");
    return;
  }

  btn.disabled = true;
  setStatus("Сохраняем изменения на сайт...", "is-dirty");

  try {
    const uploadQueue = [
      ...Object.entries(pendingUploads).map(([key, item]) => ({
        item,
        apply: () => setByPath(state, key, item.filename)
      })),
      ...(state.results?.photos || [])
        .filter((ph) => ph._pending)
        .map((ph) => ({
          item: ph._pending,
          apply: () => {
            ph.src = ph._pending.filename;
            delete ph._pending;
          }
        }))
    ];

    for (let i = 0; i < uploadQueue.length; i++) {
      const task = uploadQueue[i];
      setStatus(`Загружаем фото (${i + 1} из ${uploadQueue.length})...`, "is-dirty");
      await putGitHubFile(task.item.filename, task.item.base64, `Обновлено фото через админку (${task.item.filename})`);
      task.apply();
    }

    setStatus("Публикуем обновлённые тексты...", "is-dirty");
    const jsonString = JSON.stringify(buildCleanStateForSave(), null, 2) + "\n";
    await putGitHubFile("data.json", utf8ToBase64(jsonString), "Обновление контента через admin.html");

    pendingUploads = {};
    localStorage.removeItem(STORAGE_KEYS.preview);
    isDirty = false;
    renderPhotosEditor();
    renderEducationEditor();
    setStatus("Готово! Изменения уже на сайте - нажми «Открыть сайт ↗» ✓", "is-ok");
  } catch (err) {
    setStatus(err.message || "Не удалось сохранить. Проверь ключ доступа.", "is-err");
  } finally {
    btn.disabled = false;
  }
}

/* ---------- Boot & Events ---------- */

async function openEditor(selectedMode) {
  mode = selectedMode;
  const authScreen = document.getElementById("auth-screen");
  const adminApp = document.getElementById("admin-app");
  const badge = document.getElementById("mode-badge");
  const pubBtn = document.getElementById("publish-btn");

  try {
    state = await loadDataFromSource();
  } catch (err) {
    showAuthError(err.message || "Не удалось подключиться. Проверь ключ и имя репозитория.");
    return;
  }

  authScreen.hidden = true;
  adminApp.hidden = false;

  if (mode === "github") {
    badge.textContent = `Подключено: ${ghConfig.repo}`;
    badge.className = "mode-badge";
    pubBtn.textContent = "Сохранить на сайте";
  } else {
    badge.textContent = "Режим проверки (локально)";
    badge.className = "mode-badge mode-badge--local";
    pubBtn.textContent = "Сохранить data.json";
  }

  renderAllEditors();
  setStatus("Все изменения сохранены");
}

function showAuthError(msg) {
  const el = document.getElementById("auth-error");
  if (!el) return;
  el.textContent = msg;
  el.hidden = !msg;
}

function bindStaticEvents() {
  // Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-tab");
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("is-active", p.getAttribute("data-panel") === tab));
    });
  });

  // Bound inputs
  document.querySelectorAll("[data-bind]").forEach((el) => {
    el.addEventListener("input", () => {
      setByPath(state, el.getAttribute("data-bind"), el.value);
      markDirty();
    });
  });

  // Theme swatches
  document.querySelectorAll("[data-theme-val]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.theme = btn.getAttribute("data-theme-val");
      document.querySelectorAll("[data-theme-val]").forEach((b) => b.classList.toggle("is-selected", b === btn));
      markDirty();
    });
  });

  // Floating CTA toggle
  document.getElementById("f-floating-cta")?.addEventListener("change", (e) => {
    if (!state.site) state.site = {};
    state.site.showFloatingCta = e.target.checked;
    markDirty();
  });

  // Season & promo controls
  document.getElementById("f-season-effect")?.addEventListener("change", (e) => {
    if (!state.season) state.season = {};
    state.season.effect = e.target.value;
    markDirty();
  });

  document.getElementById("f-banner-enabled")?.addEventListener("change", (e) => {
    if (!state.season) state.season = {};
    state.season.bannerEnabled = e.target.checked;
    markDirty();
  });

  document.getElementById("f-combo-discount")?.addEventListener("change", (e) => {
    if (!state.programs) state.programs = {};
    if (!state.programs.combo) state.programs.combo = {};
    state.programs.combo.discountEnabled = e.target.checked;
    markDirty();
  });

  // Wheel controls
  document.getElementById("f-wheel-enabled")?.addEventListener("change", (e) => {
    ensureWheelDefaults(state);
    state.wheel.enabled = e.target.checked;
    markDirty();
  });

  document.getElementById("f-wheel-autoopen")?.addEventListener("change", (e) => {
    ensureWheelDefaults(state);
    state.wheel.autoOpen = e.target.checked;
    markDirty();
  });

  document.getElementById("f-wheel-mode")?.addEventListener("change", (e) => {
    ensureWheelDefaults(state);
    state.wheel.mode = e.target.value;
    markDirty();
  });

  document.getElementById("f-wheel-onespin")?.addEventListener("change", (e) => {
    ensureWheelDefaults(state);
    state.wheel.oneSpinPerDevice = e.target.checked;
    markDirty();
  });

  document.getElementById("add-wheel-sector-btn")?.addEventListener("click", () => {
    ensureWheelDefaults(state);
    if (state.wheel.sectors.length >= 12) {
      setStatus("Максимум 12 секторов, чтобы цифры оставались крупными и читаемыми", "is-err");
      return;
    }
    const nextNum = String(state.wheel.sectors.length + 1);
    state.wheel.sectors.push({ num: nextNum, prize: "", active: true });
    renderWheelEditor();
    markDirty();
  });

  // Add result photos (supports picking 1 or multiple photos at once!)
  document.getElementById("add-result-photo-input")?.addEventListener("change", async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    if (!state.results) state.results = {};
    if (!Array.isArray(state.results.photos)) state.results.photos = [];
    setStatus(`Сжимаем фото (${files.length})...`, "is-dirty");
    try {
      for (let i = 0; i < files.length; i++) {
        const res = await compressImageFile(files[i]);
        const filename = `assets/result-${Date.now()}-${i + 1}.jpg`;
        const entry = {
          src: mode === "local" ? res.dataUrl : filename,
          alt: `Результат клиентки ${state.results.photos.length + 1}`,
          _pending: { filename, base64: res.base64, dataUrl: res.dataUrl, sizeKb: res.sizeKb }
        };
        state.results.photos.push(entry);
      }
      renderPhotosEditor();
      markDirty();
    } catch (err) {
      setStatus(err.message || "Не удалось обработать фото", "is-err");
    } finally {
      e.target.value = "";
    }
  });

  // Add buttons
  document.getElementById("add-edu-btn")?.addEventListener("click", () => {
    const nextNum = String((state.education.items?.length || 0) + 1).padStart(2, "0");
    state.education.items.push({ num: nextNum, title: "", subtitle: "", badge: "ОБУЧЕНИЕ", chips: [], docPhoto: "" });
    renderEducationEditor();
    markDirty();
  });

  document.getElementById("add-review-btn")?.addEventListener("click", () => {
    state.results.reviews.push({ text: "", author: "@" });
    renderReviewsEditor();
    markDirty();
  });

  document.getElementById("add-faq-btn")?.addEventListener("click", () => {
    state.faq.items.push({ question: "", answer: "" });
    renderFaqEditor();
    markDirty();
  });

  // Preview, Download, Publish, Logout
  const openPreview = () => {
    if (savePreviewToStorage()) {
      window.open("index.html?preview=1", "_blank", "noopener");
    }
  };
  document.getElementById("preview-btn")?.addEventListener("click", openPreview);
  document.getElementById("save-preview-btn")?.addEventListener("click", openPreview);
  document.getElementById("download-json-btn")?.addEventListener("click", downloadJsonFile);
  document.getElementById("publish-btn")?.addEventListener("click", publishChanges);

  document.getElementById("logout-btn")?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEYS.token);
    localStorage.removeItem(STORAGE_KEYS.preview);
    window.location.reload();
  });

  // Auth form
  const tokenInput = document.getElementById("input-token");
  const repoInput = document.getElementById("input-repo");
  const branchInput = document.getElementById("input-branch");

  const detectedRepo = detectGitHubRepo() || localStorage.getItem(STORAGE_KEYS.repo) || "";
  if (repoInput) repoInput.value = detectedRepo;
  if (branchInput) branchInput.value = localStorage.getItem(STORAGE_KEYS.branch) || "main";
  if (!detectedRepo) {
    document.getElementById("repo-details")?.setAttribute("open", "");
  }

  document.getElementById("toggle-token-btn")?.addEventListener("click", (e) => {
    const isPwd = tokenInput.type === "password";
    tokenInput.type = isPwd ? "text" : "password";
    e.target.textContent = isPwd ? "Скрыть" : "Показать";
  });

  document.getElementById("auth-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    showAuthError("");
    const token = tokenInput.value.trim();
    const repo = repoInput.value.trim();
    const branch = branchInput.value.trim() || "main";

    if (!token) {
      showAuthError("Вставь ключ доступа");
      return;
    }
    if (!repo || !repo.includes("/")) {
      document.getElementById("repo-details")?.setAttribute("open", "");
      showAuthError("Укажи репозиторий в формате логин/название");
      return;
    }

    ghConfig = { token, repo, branch };
    const submitBtn = document.getElementById("auth-submit");
    submitBtn.disabled = true;
    submitBtn.textContent = "Проверяем ключ...";
    try {
      await ghRequest(`contents/data.json?ref=${encodeURIComponent(branch)}`);
      localStorage.setItem(STORAGE_KEYS.token, token);
      localStorage.setItem(STORAGE_KEYS.repo, repo);
      localStorage.setItem(STORAGE_KEYS.branch, branch);
      await openEditor("github");
    } catch {
      showAuthError("Не удалось подключиться. Проверь ключ доступа и название репозитория.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Войти и редактировать";
    }
  });

  document.getElementById("local-mode-btn")?.addEventListener("click", () => openEditor("local"));
}

async function initAdmin() {
  parseMagicHash();
  bindStaticEvents();

  const savedToken = localStorage.getItem(STORAGE_KEYS.token) || "";
  const savedRepo = localStorage.getItem(STORAGE_KEYS.repo) || detectGitHubRepo();
  const savedBranch = localStorage.getItem(STORAGE_KEYS.branch) || "main";

  if (savedToken && savedRepo) {
    ghConfig = { token: savedToken, repo: savedRepo, branch: savedBranch };
    await openEditor("github");
  }
}

document.addEventListener("DOMContentLoaded", initAdmin);
