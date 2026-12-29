// Main application controller for 4 Taste Restaurant Menu (View-Only, EN / KU / AR)

import { DEFAULT_CATEGORIES, DEFAULT_MENU_ITEMS } from "./default-menu.js?v=3";
import { subscribeToMenu } from "./menu-service.js?v=3";
import {
  UI_STRINGS,
  CATEGORY_LABELS,
  OPTION_LABELS,
  VARIANT_LABELS,
  DISH_TRANSLATIONS
} from "./translations.js?v=3";

const LANG_STORAGE_KEY = "four_taste_lang_v1";

const CATEGORY_ICONS = {
  All: "🍽",
  Burger: "🍔",
  Doner: "🥙",
  Pizza: "🍕",
  Lasagna: "🍝",
  Sides: "🍟",
  Salads: "🥗",
  Drinks: "🥤"
};

function loadSavedLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && UI_STRINGS[saved]) return saved;
  } catch {
    // ignore storage errors
  }
  return "en";
}

const state = {
  lang: loadSavedLang(),
  items: [],
  usingFallback: false,
  firestoreEmpty: false,
  selectedCategory: "All",
  searchQuery: "",
  activeDishId: null
};

// DOM references
const el = {
  langButtons: document.querySelectorAll(".lang-btn[data-lang]"),
  brandSub: document.getElementById("brandSub"),
  heroEyebrow: document.getElementById("heroEyebrow"),
  heroTitleBefore: document.getElementById("heroTitleBefore"),
  heroTitleAccent: document.getElementById("heroTitleAccent"),
  heroSubtitle: document.getElementById("heroSubtitle"),
  exploreMenuBtn: document.getElementById("exploreMenuBtn"),
  highlight1Label: document.getElementById("highlight1Label"),
  highlight2Label: document.getElementById("highlight2Label"),
  highlight3Label: document.getElementById("highlight3Label"),
  sectionTag: document.getElementById("sectionTag"),
  sectionTitle: document.getElementById("sectionTitle"),
  emptyTitle: document.getElementById("emptyTitle"),
  emptyDesc: document.getElementById("emptyDesc"),
  footerHours: document.getElementById("footerHours"),
  footerClosed: document.getElementById("footerClosed"),
  footerRights: document.getElementById("footerRights"),
  donerNote: document.getElementById("donerNote"),
  donerNoteTitle: document.getElementById("donerNoteTitle"),
  donerNoteText: document.getElementById("donerNoteText"),
  allergyNoticeText: document.getElementById("allergyNoticeText"),

  categoryTabs: document.getElementById("categoryTabs"),
  searchInput: document.getElementById("searchInput"),
  menuGrid: document.getElementById("menuGrid"),
  emptyState: document.getElementById("emptyState"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),

  dishModal: document.getElementById("dishModal"),
  dishModalImage: document.getElementById("dishModalImage"),
  dishModalCategory: document.getElementById("dishModalCategory"),
  dishModalTitle: document.getElementById("dishModalTitle"),
  dishModalPrice: document.getElementById("dishModalPrice"),
  dishModalDesc: document.getElementById("dishModalDesc"),
  dishOptionsSection: document.getElementById("dishOptionsSection"),
  dishOptionsLabel: document.getElementById("dishOptionsLabel"),
  dishModalOptionsList: document.getElementById("dishModalOptionsList"),

  footerYear: document.getElementById("footerYear")
};

// ============================================================
// Translation Helpers
// ============================================================
function t(key) {
  return (UI_STRINGS[state.lang] && UI_STRINGS[state.lang][key]) || UI_STRINGS.en[key] || "";
}

function translateCategory(cat) {
  return CATEGORY_LABELS[cat]?.[state.lang] || cat;
}

function translateOptionLabel(label) {
  if (!label) return t("options");
  if (state.lang === "en") return label;
  return OPTION_LABELS[label]?.[state.lang] || label;
}

function translateVariantLabel(label) {
  if (state.lang === "en") return label;
  return VARIANT_LABELS[label]?.[state.lang] || label;
}

function translateDish(item) {
  if (state.lang === "en") {
    return { name: item.name, description: item.description };
  }
  const entry = DISH_TRANSLATIONS[item.name]?.[state.lang];
  return {
    name: entry?.name || item.name,
    description: entry && "desc" in entry ? entry.desc : item.description
  };
}

function applyLanguage(lang) {
  if (!UI_STRINGS[lang]) return;
  state.lang = lang;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // ignore storage errors
  }

  const strings = UI_STRINGS[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = strings.dir;

  el.langButtons.forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("lang-btn--active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  if (el.brandSub) el.brandSub.textContent = strings.brandSub;
  if (el.heroEyebrow) el.heroEyebrow.textContent = strings.heroEyebrow;
  if (el.heroTitleBefore) el.heroTitleBefore.textContent = strings.heroTitleBefore;
  if (el.heroTitleAccent) el.heroTitleAccent.textContent = strings.heroTitleAccent;
  if (el.heroSubtitle) el.heroSubtitle.textContent = strings.heroSubtitle;
  if (el.exploreMenuBtn) el.exploreMenuBtn.textContent = strings.exploreMenu;
  if (el.highlight1Label) el.highlight1Label.textContent = strings.highlight1Label;
  if (el.highlight2Label) el.highlight2Label.textContent = strings.highlight2Label;
  if (el.highlight3Label) el.highlight3Label.textContent = strings.highlight3Label;
  if (el.sectionTag) el.sectionTag.textContent = strings.sectionTag;
  if (el.sectionTitle) el.sectionTitle.textContent = strings.sectionTitle;
  if (el.searchInput) el.searchInput.placeholder = strings.searchPlaceholder;
  if (el.emptyTitle) el.emptyTitle.textContent = strings.emptyTitle;
  if (el.emptyDesc) el.emptyDesc.textContent = strings.emptyDesc;
  if (el.resetFiltersBtn) el.resetFiltersBtn.textContent = strings.resetFilters;
  if (el.footerHours) el.footerHours.textContent = strings.openDays;
  if (el.footerClosed) el.footerClosed.textContent = strings.fridaysClosed;
  if (el.footerRights) el.footerRights.textContent = strings.rights;
  if (el.donerNoteTitle) el.donerNoteTitle.textContent = strings.donerNoteTitle;
  if (el.donerNoteText) el.donerNoteText.textContent = strings.donerNoteText;
  if (el.allergyNoticeText) el.allergyNoticeText.textContent = strings.allergyNotice;

  renderCategoryTabs();
  renderMenuGrid();

  if (!el.dishModal.hidden && state.activeDishId) {
    openDishModal(state.activeDishId);
  }
}

// ============================================================
// Utilities
// ============================================================
function formatPrice(val) {
  if (val === null || val === undefined || val === "") return "";
  const num = Number(val);
  if (Number.isNaN(num)) return "";
  if (num >= 100) {
    return num.toLocaleString("en-US", { maximumFractionDigits: 0 });
  }
  return `$${num.toFixed(2)}`;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getAllCategories() {
  const dynamic = state.items.map((item) => item.category).filter(Boolean);
  return Array.from(new Set([...DEFAULT_CATEGORIES, ...dynamic]));
}

function renderOptionsRowsHtml(item) {
  const variants = Array.isArray(item.variants) ? item.variants : [];
  const rows = variants
    .map((v) => {
      const hasPrice = v.price !== null && v.price !== undefined && v.price !== "";
      return `
        <div class="option-row option-row--readonly">
          <span class="option-row__name">${escapeHtml(translateVariantLabel(v.label))}</span>
          ${hasPrice ? `<span class="option-row__price" dir="ltr">${formatPrice(v.price)}</span>` : ""}
        </div>`;
    })
    .join("");

  const comboRow = item.comboPrice
    ? `
      <div class="option-row option-row--readonly option-row--combo">
        <span class="option-row__name">${escapeHtml(t("combo"))} <small>${escapeHtml(t("comboDesc"))}</small></span>
        <span class="option-row__price" dir="ltr">+${formatPrice(item.comboPrice)}</span>
      </div>`
    : "";

  return rows + comboRow;
}

// ============================================================
// Rendering
// ============================================================
function renderCategoryTabs() {
  const categories = getAllCategories();
  el.categoryTabs.innerHTML = categories
    .map(
      (cat) => `
      <button
        type="button"
        role="tab"
        aria-selected="${state.selectedCategory === cat}"
        class="tab ${state.selectedCategory === cat ? "tab--active" : ""}"
        data-category="${escapeHtml(cat)}"
      >
        ${CATEGORY_ICONS[cat] ? `<span aria-hidden="true">${CATEGORY_ICONS[cat]}</span> ` : ""}${escapeHtml(translateCategory(cat))}
      </button>`
    )
    .join("");

  el.categoryTabs.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedCategory = btn.dataset.category;
      renderCategoryTabs();
      renderMenuGrid();
    });
  });
}

function getFilteredItems() {
  const q = state.searchQuery.trim().toLowerCase();
  return state.items
    .filter((item) => {
      if (state.selectedCategory !== "All" && item.category !== state.selectedCategory) {
        return false;
      }
      if (q) {
        const translated = translateDish(item);
        const catLabel = translateCategory(item.category);
        const hay = `${item.name} ${item.description} ${item.category} ${translated.name} ${translated.description} ${catLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
}

function renderMenuGrid() {
  if (el.donerNote) {
    el.donerNote.hidden = state.selectedCategory !== "Doner";
  }
  const items = getFilteredItems();

  if (items.length === 0) {
    el.menuGrid.innerHTML = "";
    el.emptyState.hidden = false;
    return;
  }

  el.emptyState.hidden = true;
  el.menuGrid.innerHTML = items
    .map((item) => {
      const available = item.available !== false;
      const translated = translateDish(item);
      const variants = Array.isArray(item.variants) ? item.variants : [];
      const hasOptions = variants.length > 0 || Boolean(item.comboPrice);
      const hasVariantPrices = variants.some((v) => v.price !== null && v.price !== undefined);
      const priceDisplay =
        variants.length > 0
          ? hasVariantPrices
            ? `${t("from")} ${formatPrice(variants[0].price)}`
            : ""
          : formatPrice(item.price);

      const optionsPanelHtml = hasOptions
        ? `<div class="options-drawer options-drawer--static">
            ${item.optionsLabel ? `<span class="dish-options__label">${escapeHtml(translateOptionLabel(item.optionsLabel))}</span>` : ""}
            ${renderOptionsRowsHtml(item)}
          </div>`
        : "";

      const hasImage = Boolean((item.imageUrl || "").trim());
      const mediaHtml = hasImage
        ? `<div class="dish-card__media" data-view-id="${escapeHtml(item.id)}" style="cursor:pointer;">
            <img
              class="dish-card__img"
              src="${escapeHtml(item.imageUrl)}"
              alt="${escapeHtml(translated.name)}"
              loading="lazy"
            />
            ${available ? "" : `<span class="badge--soldout">${escapeHtml(t("soldOut"))}</span>`}
          </div>`
        : "";

      return `
        <article class="dish-card ${available ? "" : "dish-card--soldout"} ${hasImage ? "" : "dish-card--no-media"}">
          ${mediaHtml}
          <div class="dish-card__body">
            <span class="dish-card__category">${escapeHtml(translateCategory(item.category))}</span>
            <div class="dish-card__head">
              <h3 class="dish-card__title" data-view-id="${escapeHtml(item.id)}" style="cursor:pointer;">${escapeHtml(translated.name)}</h3>
              <span class="dish-card__price">${escapeHtml(priceDisplay)}</span>
            </div>
            ${translated.description ? `<p class="dish-card__desc">${escapeHtml(translated.description)}</p>` : ""}
            ${optionsPanelHtml}
            <div class="dish-card__footer" style="justify-content:flex-end;">
              <span class="dish-card__meta" data-view-id="${escapeHtml(item.id)}" style="color:var(--accent-bright);font-weight:600;cursor:pointer;">${escapeHtml(t("details"))}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  el.menuGrid.querySelectorAll("[data-view-id]").forEach((node) => {
    node.addEventListener("click", () => openDishModal(node.dataset.viewId));
  });
}

// ============================================================
// Interactions
// ============================================================
function openDishModal(id) {
  const item = state.items.find((i) => i.id === id);
  if (!item) return;

  state.activeDishId = id;
  const translated = translateDish(item);

  const modalMedia = el.dishModalImage.closest(".dish-modal__media");
  if ((item.imageUrl || "").trim()) {
    el.dishModalImage.src = item.imageUrl;
    el.dishModalImage.alt = translated.name;
    if (modalMedia) modalMedia.hidden = false;
  } else {
    el.dishModalImage.removeAttribute("src");
    el.dishModalImage.alt = "";
    if (modalMedia) modalMedia.hidden = true;
  }

  const variants = Array.isArray(item.variants) ? item.variants : [];
  const hasOptions = variants.length > 0 || Boolean(item.comboPrice);
  const hasVariantPrices = variants.some((v) => v.price !== null && v.price !== undefined);

  el.dishModalCategory.textContent = translateCategory(item.category);
  el.dishModalTitle.textContent = translated.name;
  el.dishModalPrice.textContent =
    variants.length > 0
      ? hasVariantPrices
        ? `${t("from")} ${formatPrice(variants[0].price)}`
        : ""
      : formatPrice(item.price);
  el.dishModalDesc.textContent = translated.description;
  el.dishModalDesc.hidden = !translated.description;

  el.dishOptionsSection.hidden = !hasOptions;
  if (hasOptions) {
    el.dishOptionsLabel.textContent = translateOptionLabel(item.optionsLabel);
    el.dishModalOptionsList.innerHTML = renderOptionsRowsHtml(item);
  }

  el.dishModal.hidden = false;
}

// ============================================================
// Event Wiring
// ============================================================
el.langButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

el.searchInput.addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  renderMenuGrid();
});

el.resetFiltersBtn.addEventListener("click", () => {
  state.selectedCategory = "All";
  state.searchQuery = "";
  el.searchInput.value = "";
  renderCategoryTabs();
  renderMenuGrid();
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.closeModal).hidden = true;
    state.activeDishId = null;
  });
});

el.dishModal.addEventListener("click", (e) => {
  if (e.target === el.dishModal) {
    el.dishModal.hidden = true;
    state.activeDishId = null;
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    el.dishModal.hidden = true;
    state.activeDishId = null;
  }
});

// ============================================================
// Initialize App & Firestore Live Sync
// ============================================================
el.footerYear.textContent = String(new Date().getFullYear());

function loadDefaultMenu() {
  state.items = DEFAULT_MENU_ITEMS.map((item, idx) => ({
    ...item,
    id: `item-${idx + 1}`
  }));
  state.usingFallback = true;
  applyLanguage(state.lang);
}

// Show menu immediately on load; sync live if Firestore has items
loadDefaultMenu();

subscribeToMenu(
  (items) => {
    if (items.length === 0) {
      state.firestoreEmpty = true;
      loadDefaultMenu();
      return;
    }

    state.firestoreEmpty = false;
    state.usingFallback = false;
    state.items = items;
    renderCategoryTabs();
    renderMenuGrid();
  },
  (error) => {
    console.warn("Firestore connection issue:", error);
    loadDefaultMenu();
  }
);
