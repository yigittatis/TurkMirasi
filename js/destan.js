"use strict";

const epicFavorite = document.querySelector("[data-epic-favorite]");
if (epicFavorite) {
  const key = "turk-mirasi-archive-favorites";
  const url = epicFavorite.dataset.epicFavorite;
  const status = document.querySelector("[data-epic-feedback]");

  function favorites() {
    const stored = readPreference(key, []);
    return new Set(Array.isArray(stored) ? stored : []);
  }

  let selected = favorites().has(url);
  function update() {
    epicFavorite.setAttribute("aria-pressed", String(selected));
    epicFavorite.textContent = selected ? "★ Favorilerde" : "☆ Favorilere ekle";
  }

  epicFavorite.addEventListener("click", () => {
    const stored = favorites();
    selected = !selected;
    if (selected) stored.add(url);
    else stored.delete(url);
    const persisted = savePreference(key, [...stored]);
    status.textContent = (selected ? "Destan favorilere eklendi." : "Destan favorilerden çıkarıldı.")
      + (persisted ? "" : " Değişiklik bu oturum için geçerli.");
    update();
  });
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) {
      selected = favorites().has(url);
      update();
    }
  });
  update();
  epicFavorite.hidden = false;
}
