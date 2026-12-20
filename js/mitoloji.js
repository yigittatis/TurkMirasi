"use strict";

function mythCard(entry) {
  const card = element("article", "card");
  const body = element("div", "body");
  const title = element("h3");
  title.append(detailLink(entry.title, entry.url));
  body.append(element("p", "eyebrow", entry.category), title,
    element("p", "", entry.summary));
  if (entry.traditions?.length) body.append(element("p", "myth-tradition", entry.traditions.join(" · ")));
  if (entry.image) {
    const figure = element("figure", "myth-figure");
    const image = picture(entry);
    if (entry.imageWidth && entry.imageHeight) {
      image.width = entry.imageWidth;
      image.height = entry.imageHeight;
    }
    figure.append(image, element("figcaption", "", entry.imageType));
    card.append(figure);
  }
  card.append(body);
  return { card, body };
}

loadCollection("home-myth", "ana-mitoloji", (records, list) => {
  const featured = ["umay", "bozkurt", "hayat-agaci"];
  for (const entry of records.filter(record => featured.includes(record.id))) {
    const { card, body } = mythCard(entry);
    body.append(link("Anlatıyı incele", entry.url));
    list.append(card);
  }
});

loadCollection("myth", "mitoloji", (records, list, status) => {
  const search = document.querySelector("#myth-search");
  const category = document.querySelector("#category");
  const tradition = document.querySelector("#myth-tradition");
  const more = document.querySelector("#myth-more");
  const shortcuts = document.querySelector(".myth-categories");
  const onlyFavorites = document.querySelector("#favorites-only");
  const favoriteStatus = document.querySelector("#favorite-status");
  const saved = readPreference("turk-mirasi-favorites", []);
  const favorites = new Set(Array.isArray(saved) ? saved : []);
  const selected = new URLSearchParams(location.search).get("fig");
  const pageSize = 12;
  let limit = pageSize;

  function makeCard(entry) {
    const { card, body } = mythCard(entry);
    const details = element("details");
    details.open = entry.id === selected && search.value === entry.title;
    details.append(element("summary", "", "Kısa anlatım"), element("p", "", entry.detail));
    const actions = element("div", "actions");
    const favorite = element("button", "button secondary");
    favorite.type = "button";
    favorite.setAttribute("aria-label", entry.title + " favori durumu");

    function updateFavorite() {
      const active = favorites.has(entry.id);
      favorite.textContent = active ? "★ Favorilerde" : "☆ Favorilere ekle";
      favorite.setAttribute("aria-pressed", String(active));
    }

    favorite.addEventListener("click", () => {
      const wasFavorite = favorites.has(entry.id);
      if (wasFavorite) favorites.delete(entry.id);
      else favorites.add(entry.id);
      const persisted = savePreference("turk-mirasi-favorites", [...favorites]);
      favoriteStatus.textContent = entry.title + (wasFavorite ? " favorilerden çıkarıldı." : " favorilere eklendi.")
        + (persisted ? "" : " Tarayıcı depolaması kullanılamadığından değişiklik geçici.");
      updateFavorite();
      if (onlyFavorites.checked && wasFavorite) {
        renderResults(true);
        onlyFavorites.focus();
      }
    });
    updateFavorite();
    actions.append(favorite, link("Detay sayfası", entry.url));
    body.append(details, actions);
    return card;
  }

  function renderResults(reset = false) {
    if (reset) limit = pageSize;
    const filtered = records.filter(entry => (!category.value || entry.category === category.value)
      && (!tradition.value || entry.traditions?.includes(tradition.value))
      && (!onlyFavorites.checked || favorites.has(entry.id))
      && matchesSearch(search.value, entry.title, entry.category, entry.summary, entry.detail,
        entry.subcategory, ...(entry.aliases ?? []), ...(entry.keywords ?? []), ...(entry.traditions ?? [])));
    const start = reset ? 0 : list.childElementCount;
    if (reset) list.replaceChildren();
    const newCards = filtered.slice(start, limit).map(makeCard);
    list.append(...newCards);
    more.hidden = limit >= filtered.length;
    if (!reset) newCards[0]?.querySelector("h3 a").focus();
    status.textContent = filtered.length ? Math.min(limit, filtered.length) + " / " + filtered.length + " kayıt gösteriliyor."
      : "Filtrelerle eşleşen kayıt bulunamadı.";
    for (const button of shortcuts.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.value === category.value));
    }
  }

  const categories = [...new Set(records.map(entry => entry.category))].sort((a, b) => a.localeCompare(b, "tr"));
  for (const label of categories) category.append(new Option(label, label));
  for (const label of ["", ...categories]) {
    const count = label ? records.filter(entry => entry.category === label).length : records.length;
    const shortcut = element("button", "", (label || "Tümü") + " · " + count);
    shortcut.type = "button";
    shortcut.value = label;
    shortcut.addEventListener("click", () => { category.value = label; renderResults(true); });
    shortcuts.append(shortcut);
  }
  const traditions = [...new Set(records.flatMap(entry => entry.traditions ?? []))].sort((a, b) => a.localeCompare(b, "tr"));
  for (const label of traditions) tradition.append(new Option(label, label));
  const selectedEntry = records.find(entry => entry.id === selected);
  if (selectedEntry) search.value = selectedEntry.title;
  search.addEventListener("input", () => renderResults(true));
  for (const control of [category, tradition, onlyFavorites]) control.addEventListener("change", () => renderResults(true));
  more.addEventListener("click", () => { limit += pageSize; renderResults(); });
  shortcuts.hidden = false;
  document.querySelector("#myth-filters").hidden = false;
  renderResults(true);
});
