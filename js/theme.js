"use strict";

const themeStorageKey = "turk-mirasi-theme";

function applyStoredTheme(value) {
  let theme = "dark";
  try {
    if (JSON.parse(value) === "light") theme = "light";
  } catch {
    // A malformed saved value falls back to dark.
  }
  document.documentElement.dataset.theme = theme;
}

try {
  applyStoredTheme(localStorage.getItem(themeStorageKey));
} catch {
  applyStoredTheme(null);
}
