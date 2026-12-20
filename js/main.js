"use strict";

const root = document.documentElement;
const themeButton = document.querySelector("#theme");
const nav = document.querySelector("#navigation");
const menuButton = document.querySelector("#menu");
const narrowScreen = matchMedia("(max-width: 940px)");
const moreMenu = nav.querySelector(".nav-more");
const moreSummary = moreMenu.querySelector("summary");
moreSummary.setAttribute("aria-expanded", String(moreMenu.open));
moreMenu.addEventListener("toggle", () => moreSummary.setAttribute("aria-expanded", String(moreMenu.open)));

function readPreference(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const filmFavorite = document.querySelector("[data-film-favorite]");
if (filmFavorite) {
  const key = "turk-mirasi-archive-favorites";
  const filmUrl = filmFavorite.dataset.filmFavorite;
  const stored = readPreference(key, []);
  const favorites = new Set(Array.isArray(stored) ? stored : []);
  const update = () => {
    const saved = favorites.has(filmUrl);
    filmFavorite.setAttribute("aria-pressed", String(saved));
    filmFavorite.textContent = saved ? "★ Favorilerde" : "☆ Favorilere ekle";
  };
  filmFavorite.addEventListener("click", () => {
    if (!favorites.delete(filmUrl)) favorites.add(filmUrl);
    savePreference(key, [...favorites]);
    update();
  });
  update();
  filmFavorite.hidden = false;
}

function updateThemeButton() {
  const dark = root.dataset.theme === "dark";
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.firstElementChild.textContent = dark ? "☀" : "☾";
}

updateThemeButton();
themeButton.addEventListener("click", () => {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  updateThemeButton();
  savePreference(themeStorageKey, theme);
});
window.addEventListener("storage", event => {
  if (event.key !== themeStorageKey && event.key !== null) return;
  applyStoredTheme(event.newValue);
  updateThemeButton();
});

function setMenu(open) {
  nav.classList.toggle("open", open);
  if (!open) moreMenu.open = false;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
}
menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && moreMenu.open) {
    moreMenu.open = false;
    moreSummary.focus();
    return;
  }
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener("click", event => {
  if (moreMenu.open && !moreMenu.contains(event.target)) moreMenu.open = false;
});
narrowScreen.addEventListener("change", () => setMenu(false));

const readingArticle = document.querySelector(".detail-page .article-content");
if (readingArticle) {
  const progress = document.createElement("progress");
  progress.className = "reading-progress";
  progress.max = 100;
  progress.setAttribute("aria-label", "Makale okuma ilerlemesi");
  document.body.append(progress);
  let scheduled = false;
  function updateProgress() {
    const bounds = readingArticle.getBoundingClientRect();
    const distance = Math.max(1, bounds.height - innerHeight * 0.75);
    progress.value = Math.max(0, Math.min(100, (innerHeight * 0.25 - bounds.top) / distance * 100));
    scheduled = false;
  }
  function scheduleProgress() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateProgress);
  }
  scheduleProgress();
  window.addEventListener("scroll", scheduleProgress, { passive: true });
  window.addEventListener("resize", scheduleProgress);
  new ResizeObserver(scheduleProgress).observe(readingArticle);
}

function element(tag, className = "", content = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.textContent = content;
  return node;
}

function link(label, url) {
  const anchor = element("a", "", label);
  setSafeLink(anchor, url);
  return anchor;
}

function setSafeLink(anchor, url) {
  anchor.removeAttribute("href");
  try {
    const target = new URL(url, document.baseURI);
    if (typeof url === "string" && url.trim() && ["https:", "http:"].includes(target.protocol)
        && !target.username && !target.password) {
      anchor.href = url;
      if (target.origin !== location.origin) anchor.rel = "noopener noreferrer";
    }
  } catch {
    // Keep the label readable if a catalog reference is malformed.
  }
}

function detailLink(label, url) {
  const anchor = link(label, url);
  anchor.classList.add("card-detail-link");
  return anchor;
}

function picture(entry) {
  const img = element("img");
  img.src = entry.image;
  img.alt = entry.alt;
  img.loading = "lazy";
  img.decoding = "async";
  return img;
}

function normalizeSearch(text) {
  return text.trim().toLocaleLowerCase("tr").replaceAll("ı", "i")
    .normalize("NFD").replace(/\p{M}/gu, "");
}

function matchesSearch(term, ...fields) {
  return normalizeSearch(fields.join(" ")).includes(normalizeSearch(term));
}

const collectionRequests = new Map();
// Giriş görseli ile ekran altındaki katalogların bağlantı yarışını önle.
const heroImage = document.querySelector(".museum-home .hero-image");
const heroReady = heroImage && typeof heroImage.decode === "function"
  ? Promise.race([
      heroImage.decode().catch(() => {}),
      new Promise(resolve => setTimeout(resolve, 1600))
    ])
  : null;

if (heroImage) {
  const photos = document.querySelectorAll("template.deferred-photo");
  const reveal = template => template.replaceWith(template.content);
  Promise.resolve(heroReady).then(() => {
    if (!("IntersectionObserver" in window)) return photos.forEach(reveal);
    const visible = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        visible.unobserve(target);
        const template = target.querySelector("template.deferred-photo");
        if (template) reveal(template);
      }
    }, { rootMargin: "400px" });
    photos.forEach(template => visible.observe(template.parentElement));
  });
}

function fetchCollection(file, { base = "" } = {}) {
  const url = base + "data/" + file + ".json";
  if (!collectionRequests.has(url)) {
    const request = (async () => {
      if (heroReady) await heroReady;
      const response = await fetch(url, { priority: document.body.classList.contains("museum-home") ? "low" : "auto" });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const records = await response.json();
      if (!Array.isArray(records) || !records.length) throw new Error("Veri bulunamadı");
      return records;
    })().catch(error => {
      collectionRequests.delete(url);
      throw error;
    });
    collectionRequests.set(url, request);
  }
  return collectionRequests.get(url);
}

async function loadCollection(id, file, render, base = "") {
  const status = document.querySelector("#" + id + "-status");
  const list = document.querySelector("#" + id + "-list");
  if (!list) return;

  status.replaceChildren("Yükleniyor…");
  status.hidden = false;
  list.setAttribute("aria-busy", "true");
  try {
    const records = await fetchCollection(file, { base });
    await render(records, list, status);
    if (status.textContent === "Yükleniyor…") {
      status.textContent = "";
      status.hidden = true;
    }
  } catch {
    list.replaceChildren();
    const retry = element("button", "button secondary", "Tekrar dene");
    retry.type = "button";
    retry.addEventListener("click", () => {
      status.tabIndex = -1;
      loadCollection(id, file, render, base);
      status.focus();
    });
    status.replaceChildren("Veri yüklenemedi. Siteyi HTTP üzerinden açtığınızı kontrol edin ve tekrar deneyin.", retry);
    status.hidden = false;
  } finally {
    list.removeAttribute("aria-busy");
  }
}
