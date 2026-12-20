"use strict";

const historianGallery = document.querySelector("#historian-gallery");
if (historianGallery) {
  const search = document.querySelector("#historian-search");
  const specialty = document.querySelector("#historian-specialty");
  const favoritesOnly = document.querySelector("#historian-favorites");
  const filters = document.querySelector("#historian-filters");
  const status = document.querySelector("#historian-status");
  const cards = [...historianGallery.querySelectorAll("[data-historian]")];
  const legacyUrls = new Map(cards.filter(card => card.dataset.legacyUrl)
    .map(card => [card.dataset.legacyUrl, card.dataset.historian]));
  const key = "turk-mirasi-archive-favorites";
  const favoriteSet = () => {
    const saved = readPreference(key, []);
    return new Set(Array.isArray(saved) ? saved.map(url => legacyUrls.get(url) ?? url) : []);
  };
  const collator = new Intl.Collator("tr");
  const specialties = [...new Set(cards.flatMap(card => card.dataset.specialties.split("|")))].sort(collator.compare);
  specialty.append(...specialties.map(name => new Option(name, name)));

  function render() {
    const favorites = favoriteSet();
    let visible = 0;
    for (const card of cards) {
      const favorite = favorites.has(card.dataset.historian);
      const button = card.querySelector("button");
      button.setAttribute("aria-pressed", String(favorite));
      button.textContent = favorite ? "★ Favorilerde" : "☆ Favorilere ekle";
      card.hidden = Boolean((favoritesOnly.checked && !favorite) ||
        (specialty.value && !card.dataset.specialties.split("|").includes(specialty.value)) ||
        !matchesSearch(search.value, card.dataset.search));
      if (!card.hidden) visible++;
    }
    status.textContent = visible ? visible + " profil bulundu." : "Aramanızla eşleşen tarihçi bulunamadı.";
  }

  for (const card of cards) {
    const button = card.querySelector("button");
    button.hidden = false;
    button.addEventListener("click", () => {
      const favorites = favoriteSet();
      if (!favorites.delete(card.dataset.historian)) favorites.add(card.dataset.historian);
      const saved = savePreference(key, [...favorites]);
      render();
      if (!saved) status.textContent = "Favori tercihi kaydedilemedi.";
      if (card.hidden) favoritesOnly.focus();
    });
  }

  search.value = new URLSearchParams(location.search).get("q") ?? "";
  filters.hidden = false;
  search.addEventListener("input", render);
  filters.addEventListener("change", render);
  window.addEventListener("pageshow", render);
  window.addEventListener("storage", event => { if (event.key === key) render(); });
  render();
}
