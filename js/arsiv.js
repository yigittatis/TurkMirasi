"use strict";

function dailyChoice(records) {
  const now = new Date();
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  return records[day % records.length];
}

const archive = document.querySelector("[data-archive]");
if (archive) loadCollection("archive", "indeks", async (records, list, status) => {
  const section = archive.dataset.archive;
  const files = { sinema: "filmler", "halk-muzigi": "turkuler", sozluk: "eski-turkce", komutanlar: "komutanlar" };
  const editions = !section
    ? [...Object.values(files), "kitaplar", "tarihciler", "rehberler"]
    : files[section] ? [files[section]] : [];
  const additions = (await Promise.all(editions.map(fetchCollection))).flat();
  const merged = new Map(records.map(record => [record.url, record]));
  for (const entry of additions) merged.set(entry.url, entry);
  const entries = [...merged.values()].filter(record =>
    !/^anma\.html(?:[?#]|$)/.test(record.url) && (!section || record.section === section));
  const dictionary = section === "sozluk";
  const commanders = section === "komutanlar";
  const dictionaryFacets = dictionary ? [
    [document.querySelector("#lexicon-topic"), record => record.topics ?? []],
    [document.querySelector("#lexicon-type"), record => [record.partOfSpeech]],
    [document.querySelector("#lexicon-script"), record => record.scripts ?? []]
  ] : [];
  if (section === "sozluk" && entries.length) {
    const record = dailyChoice(entries);
    const daily = document.querySelector("#dictionary-daily");
    const title = element("h2", "", "Günün kelimesi");
    daily.replaceChildren(title, link(record.title, record.url), element("p", "", record.summary));
    daily.hidden = false;
    const count = document.querySelector("#lexicon-count");
    count.textContent = `${entries.length} sözlük maddesi`;
    count.hidden = false;
  }
  const filters = document.querySelector("#archive-filters");
  const search = document.querySelector("#archive-search");
  const category = document.querySelector("#archive-category");
  const extra = document.querySelector("#archive-extra");
  const militaryOnly = section === "sinema" ? document.querySelector("#film-military") : null;
  const filmPeriod = section === "sinema" ? document.querySelector("#film-period") : null;
  const filmSort = section === "sinema" ? document.querySelector("#film-sort") : null;
  const musicThemes = section === "halk-muzigi" ? [...filters.querySelectorAll("[data-music-theme]")] : [];
  const favoriteOnly = document.querySelector("#archive-favorite");
  const key = "turk-mirasi-archive-favorites";
  const saved = readPreference(key, []);
  const legacyUrls = new Map(entries.filter(record => record.legacyUrl).map(record => [record.legacyUrl, record.url]));
  const favorites = new Set(Array.isArray(saved) ? saved.map(url => legacyUrls.get(url) ?? url) : []);
  const collator = new Intl.Collator("tr");
  const pageSize = section === "sozluk" || !section ? 30 : 24;
  let limit = pageSize;
  const more = element("button", "button secondary archive-more", "Daha fazla göster");
  if (filmPeriod) document.querySelector("#cinema-count").textContent = entries.length + " film";
  more.type = "button";
  more.hidden = true;
  list.after(more);
  const categoryValues = record => {
    if (!section) return [record.sectionName];
    if (dictionary) return record.periods ?? [record.category];
    if (commanders) return record.categories ?? [record.category];
    if (section === "sinema") return [...record.category.split(", "), ...(record.tags ?? [])];
    if (section === "halk-muzigi") {
      const legacy = record.category === "Türkü" ? ["Türkü hikâyeleri"] : [];
      return [record.category, ...legacy, ...(record.collections ?? [])];
    }
    return [record.category];
  };
  function extraValue(record) {
    if (section === "destanlar") return record.tradition;
    if (section === "sozluk") return record.title[0].toLocaleUpperCase("tr");
    if (section === "halk-muzigi" || section === "komutanlar") return record.region;
    return record.year;
  }

  for (const [select, values] of [[category, entries.flatMap(categoryValues)], [extra, entries.map(extraValue)],
    [filmPeriod, entries.map(record => record.period)],
    ...dictionaryFacets.map(([control, facet]) => [control, entries.flatMap(facet)])]) {
    if (!select) continue;
    const unique = [...new Set(values.filter(Boolean))].sort(collator.compare);
    select.append(...unique.map(value => new Option(value, value)));
  }
  const alphabet = dictionary ? document.querySelector("#lexicon-letters") : null;
  const titlesById = dictionary ? new Map(entries.map(record => [record.id, record.title])) : null;
  if (alphabet) {
    for (const letter of ["", ..."ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ"]) {
      const button = element("button", "lexicon-letter", letter || "Tümü");
      button.type = "button";
      button.value = letter;
      button.disabled = ![...extra.options].some(option => option.value === letter);
      button.addEventListener("click", () => {
        extra.value = button.value;
        render(true);
      });
      alphabet.append(button);
    }
    alphabet.hidden = false;
  }

  function makeCard(record) {
    const card = element("article", "card");
    if (commanders) {
      const portrait = record.portrait;
      const frame = element("figure", "military-portrait");
      if (portrait) {
        const image = picture({ image: portrait.image, alt: record.title + " · " + portrait.label });
        image.width = portrait.width;
        image.height = portrait.height;
        if (portrait.width < 300) image.dataset.smallPortrait = "";
        frame.append(image, element("figcaption", "", portrait.label));
      } else {
        const placeholder = element("div", "military-placeholder");
        placeholder.append(element("span", "", record.title.split(" ").map(word => word[0]).slice(0, 3).join("")),
          element("small", "", "Portre yer tutucusu"));
        frame.append(placeholder);
      }
      card.append(frame);
    } else if (section === "sinema") {
      const cover = element("div", "film-poster");
      function showPlaceholder() {
        const caption = element("div", "film-poster-label");
        cover.dataset.scene = String([...record.id].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 8, 0));
        caption.append(element("strong", "film-poster-title", record.title),
          element("span", "film-poster-year", record.year),
          element("small", "", "Temsili film görseli"));
        cover.replaceChildren(caption);
      }
      if (record.posterStatus === "licensed" && record.poster?.image) {
        const image = picture({ image: record.poster.image, alt: record.title + " film afişi" });
        image.addEventListener("error", showPlaceholder, { once: true });
        cover.append(image);
      } else showPlaceholder();
      card.append(cover);
    } else if (section === "halk-muzigi" && record.imageStatus) {
      card.append(musicCover(record));
    } else if (section && record.image) card.append(picture(record));
    const body = element("div", "body");
    const title = element("h3");
    title.append(detailLink(record.title, record.url));
    body.append(element("p", "eyebrow", section ? record.category : record.sectionName), title,
      element("p", "", record.summary));
    if (commanders) {
      body.append(element("p", "military-meta", [record.rank, record.years, record.region].join(" · ")),
        link("Profili incele", record.url));
    }
    if (dictionary) {
      if (record.historical) {
        const script = element("bdi", "lexicon-runic", record.historical);
        script.dir = "rtl";
        script.lang = "otk";
        title.append(script);
      }
      const metadata = [record.partOfSpeech, ...(record.topics ?? [])].filter(Boolean);
      if (metadata.length) body.append(element("p", "lexicon-meta", metadata.join(" · ")));
      body.append(link("Maddeyi incele", record.url));
    }
    if (section === "destanlar") {
      body.append(element("p", "epic-meta", record.tradition),
        link("Destanı oku", record.url));
    }
    if (record.region && section === "halk-muzigi") body.append(element("p", "", record.region));
    if (record.artist && section === "halk-muzigi") body.append(element("p", "", record.artist));
    if (record.collections?.length && section === "halk-muzigi") {
      body.append(element("p", "music-collections", record.collections.join(" · ")));
    }
    if (section === "sinema") body.append(element("p", "", [record.year, record.director].filter(Boolean).join(" · ")),
      link("Filmi incele", record.url));
    if (favoriteOnly) {
      const button = element("button", "button secondary");
      button.type = "button";
      button.setAttribute("aria-label", record.title + " favori durumu");
      function update() {
        button.setAttribute("aria-pressed", String(favorites.has(record.url)));
        button.textContent = favorites.has(record.url) ? "★ Favorilerde" : "☆ Favorilere ekle";
      }
      update();
      button.addEventListener("click", () => {
        if (!favorites.delete(record.url)) favorites.add(record.url);
        const persisted = savePreference(key, [...favorites]);
        if (favoriteOnly.checked) {
          render(true);
          favoriteOnly.focus();
        }
        update();
        document.querySelector("#archive-feedback").textContent = record.title +
          (favorites.has(record.url) ? " favorilere eklendi." : " favorilerden çıkarıldı.") +
          (persisted ? "" : " Değişiklik bu oturum için geçerli.");
      });
      body.append(button);
    }
    card.append(body);
    return card;
  }

  function render(reset = false) {
    if (reset) limit = pageSize;
    const results = entries.filter(record =>
      (!category.value || categoryValues(record).includes(category.value)) &&
      (!extra?.value || extra.value === extraValue(record)) &&
      (!filmPeriod?.value || filmPeriod.value === record.period) &&
      dictionaryFacets.every(([control, values]) => !control.value || values(record).includes(control.value)) &&
      (!militaryOnly?.checked || categoryValues(record).includes("Askerî ve Kahramanlık Filmleri")) &&
      musicThemes.every(input => !input.checked || record.collections?.includes(input.value)) &&
      (!favoriteOnly?.checked || favorites.has(record.url)) &&
      matchesSearch(search.value, record.title, record.summary, record.search, record.sectionName,
        ...(dictionary ? [record.aliases, record.transcription, record.historical, record.periods,
          record.partOfSpeech, record.topics, record.scripts,
          record.relatedTerms?.map(id => titlesById.get(id))] : []),
        ...(section === "sinema" ? [record.director, record.screenwriter, record.cast, record.year,
          record.aliases, record.period, record.castCredits?.map(credit => credit.character),
          categoryValues(record).join(" ")] : []),
        ...(section === "halk-muzigi" ? [record.artist, record.composer, record.lyricist, record.region,
          record.album, record.type, record.description, ...categoryValues(record), ...(record.tags ?? [])] : [])));
    if (filmSort?.value) {
      const comparisons = {
        title: (a, b) => collator.compare(a.title, b.title),
        year: (a, b) => Number(b.year) - Number(a.year),
        genre: (a, b) => collator.compare(a.genres?.[0] ?? a.category, b.genres?.[0] ?? b.category)
      };
      results.sort((a, b) => comparisons[filmSort.value](a, b) || collator.compare(a.title, b.title));
    }
    if (dictionary && search.value.trim()) {
      const term = normalizeSearch(search.value);
      const headRank = new Map(results.map(record => {
        const heads = [record.headword ?? record.title, record.transcription, ...(record.aliases ?? [])].filter(Boolean).map(normalizeSearch);
        const rank = heads.includes(term) ? 0 : heads.some(head => head.startsWith(term)) ? 1 : 2;
        return [record.id, rank];
      }));
      results.sort((a, b) => headRank.get(a.id) - headRank.get(b.id));
    }
    const shown = Math.min(limit, results.length);
    const firstNew = reset ? 0 : list.children.length;
    if (reset) list.replaceChildren();
    list.append(...results.slice(firstNew, shown).map(makeCard));
    more.hidden = shown >= results.length;
    if (alphabet) for (const button of alphabet.children) {
      button.setAttribute("aria-pressed", String(button.value === extra.value));
    }
    status.textContent = results.length ? `${results.length} kayıt bulundu, ${shown} kayıt gösteriliyor.` : "Aramanızla eşleşen kayıt bulunamadı.";
    if (!reset) list.children[firstNew]?.querySelector("h3 a")?.focus();
  }

  if (section === "sozluk") entries.sort((a, b) => collator.compare(a.title, b.title));
  if (section === "komutanlar") entries.sort((a, b) => a.order - b.order);
  search.value = new URLSearchParams(location.search).get("q") ?? "";
  function applyArchiveAnchor() {
    if (location.hash === "#favoriler") {
      favoriteOnly.checked = true;
      favoriteOnly.focus();
    } else if (location.hash === "#arama") {
      favoriteOnly.checked = false;
      search.focus();
    }
    render(true);
  }
  more.addEventListener("click", () => {
    limit += pageSize;
    render();
  });
  search.addEventListener("input", () => render(true));
  filters.addEventListener("change", event => {
    if (event.target !== search) render(true);
  });
  filters.hidden = false;
  if (favoriteOnly) {
    window.addEventListener("hashchange", applyArchiveAnchor);
    applyArchiveAnchor();
  } else render(true);
});

if (document.querySelector("#home-picks")) loadCollection("home-picks", "indeks", async (records, list) => {
  const books = await fetchCollection("gunun-kitabi").catch(() => fetchCollection("kitaplar")).catch(() => []);
  const selection = [...records, ...books];
  for (const [section, label, category] of [
    ["sozluk", "Günün kelimesi"], ["halk-muzigi", "Günün türküsü", "Türkü"],
    ["sinema", "Öne çıkan Türk filmi"], ["kitaplar", "Günün kitabı"], ["destanlar", "Öne çıkan destan"]
  ]) {
    const choices = selection.filter(record => record.section === section && (!category || record.category === category));
    if (!choices.length) continue;
    const record = dailyChoice(choices);
    const card = element("section", "card body");
    const title = element("h2");
    title.append(detailLink(record.title, record.url));
    card.append(element("p", "eyebrow", label), title, element("p", "", record.summary));
    list.append(card);
  }
});

if (document.querySelector("#latest-list")) loadCollection("latest", "indeks", (records, list) => {
  for (const [index, record] of records.slice(-3).reverse().entries()) {
    const card = element("article", "card");
    if (index === 0) card.append(picture(record.image ? record : { image: "img/bozkir.jpg", alt: "" }));
    const body = element("div", "body");
    const title = element("h3");
    title.append(detailLink(record.title, record.url));
    body.append(element("p", "eyebrow", record.sectionName), title, element("p", "", record.summary));
    card.append(body);
    list.append(card);
  }
});
