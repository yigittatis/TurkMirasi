"use strict";

const dedicatedBook = document.querySelector("[data-book-id]")?.dataset.bookId;
const bookBase = dedicatedBook ? "../" : "";
const bookTypes = ["Başlangıç", "Orta", "İleri", "Akademik"];
const readingStates = [["want", "Okumak istiyorum"], ["reading", "Şu anda okuyorum"], ["read", "Okudum"]];
const readingKey = "turk-mirasi-book-reading";
const bookPath = url => /^(https?:|#)/.test(url) ? url : bookBase + url;

function initBooks(books, list, status) {
  const filters = document.querySelector("#book-filters");
  const search = document.querySelector("#book-search");
  const period = document.querySelector("#book-period");
  const category = document.querySelector("#book-category");
  const level = document.querySelector("#book-level");
  const type = document.querySelector("#book-type");
  const sorting = document.querySelector("#book-sort");
  const readingFilter = document.querySelector("#book-reading-filter");
  const favorite = document.querySelector("#book-favorite");
  const detail = document.querySelector("#book-detail");
  const more = document.querySelector("#book-more");
  const feedback = document.querySelector("#book-feedback");
  const byId = new Map(books.map(book => [book.id, book]));
  const key = "turk-mirasi-archive-favorites";
  const stored = readPreference(key, []);
  const favorites = new Set(Array.isArray(stored) ? stored : []);
  const storedReading = readPreference(readingKey, {});
  const reading = new Map(Object.entries(storedReading ?? {}).filter(([id, value]) =>
    byId.has(id) && readingStates.some(([key]) => key === value)));
  const relationNames = new Map();
  const collator = new Intl.Collator("tr");
  const pageSize = 18;
  let limit = pageSize;

  for (const [select, values] of [
    [period, books.flatMap(book => book.periods ?? [])],
    [category, books.flatMap(book => book.categories ?? [book.category])],
    [level, bookTypes.filter(value => books.some(book => book.level === value))],
    [type, books.map(book => book.type)]
  ]) {
    if (!select) continue;
    const options = [...new Set(values)];
    if (select !== level) options.sort(collator.compare);
    select.append(...options.map(value => new Option(value, value)));
  }

  function cover(book, title) {
    const node = element("header", "book-cover");
    const visual = book.archivalCover ?? book.cover;
    function fallback() {
      const tone = [...book.id].reduce((index, character) => (index * 31 + character.charCodeAt(0)) % 8, 0);
      node.dataset.binding = String(tone);
      node.replaceChildren(element("p", "eyebrow", "Temsili kapak"), title,
        element("p", "collection-meta", book.author),
        element("p", "book-cover-period", [book.type, book.periods[0]].join(" · ")));
    }
    fallback();
    if (visual?.status === "licensed" && visual.image) {
      const img = picture({ image: bookPath(visual.image), alt: book.title + " · " + (visual.label ?? "Kitap kapağı") });
      if (visual.width && visual.height) {
        img.width = visual.width;
        img.height = visual.height;
      }
      img.addEventListener("error", fallback, { once: true });
      delete node.dataset.binding;
      node.replaceChildren(img, element("p", "book-cover-period", visual.label ?? "Kitap kapağı"),
        title, element("p", "collection-meta", book.author));
    }
    return node;
  }

  function favoriteButton(book) {
    const button = element("button", "button secondary");
    button.type = "button";
    button.setAttribute("aria-label", book.title + " favori durumu");
    const update = () => {
      const saved = favorites.has(book.url);
      button.setAttribute("aria-pressed", String(saved));
      button.textContent = saved ? "★ Favorilerde" : "☆ Favorilere ekle";
    };
    update();
    button.addEventListener("click", () => {
      if (!favorites.delete(book.url)) favorites.add(book.url);
      savePreference(key, [...favorites]);
      update();
      feedback.textContent = book.title + (favorites.has(book.url) ? " favorilere eklendi." : " favorilerden çıkarıldı.");
      if (favorite?.checked) {
        render(true);
        favorite.focus();
      }
    });
    return button;
  }

  function readingControl(book) {
    const label = element("label", "book-reading-control", "Okuma durumu");
    const control = element("select");
    control.setAttribute("aria-label", book.title + " okuma durumu");
    control.append(new Option("Listeme ekle", ""), ...readingStates.map(([value, caption]) => new Option(caption, value)));
    control.value = reading.get(book.id) ?? "";
    control.addEventListener("change", () => {
      if (control.value) reading.set(book.id, control.value);
      else reading.delete(book.id);
      const saved = savePreference(readingKey, Object.fromEntries(reading));
      for (const matching of document.querySelectorAll("select[data-reading-book]")) {
        if (matching.dataset.readingBook === book.id) matching.value = control.value;
      }
      feedback.textContent = (control.value ? book.title + " okuma listesinde güncellendi." : book.title + " okuma listesinden çıkarıldı.")
        + (saved ? "" : " Değişiklik bu oturum için geçerli.");
      if (readingFilter?.value) {
        render(true);
        if (!control.isConnected) readingFilter.focus();
      }
    });
    control.dataset.readingBook = book.id;
    label.append(control);
    return label;
  }

  function card(book) {
    const node = element("article", "card body collection-entry");
    const title = element("h3");
    title.append(detailLink(book.title, book.detailUrl));
    const tools = element("div", "catalog-description");
    tools.append(element("p", "book-card-meta", [book.level, ...book.categories].join(" · ")),
      element("p", "", book.summary), link("Kitabı incele", book.detailUrl), favoriteButton(book), readingControl(book));
    node.append(cover(book, title), tools);
    return node;
  }

  function render(reset) {
    if (reset) limit = pageSize;
    const results = books.filter(book =>
      (!period.value || book.periods.includes(period.value)) &&
      (!category.value || book.categories.includes(category.value)) &&
      (!level.value || book.level === level.value) &&
      (!type.value || book.type === type.value) &&
      (!readingFilter.value || (readingFilter.value === "saved" ? reading.has(book.id) : reading.get(book.id) === readingFilter.value)) &&
      (!favorite.checked || favorites.has(book.url)) &&
      matchesSearch(search.value, book.title, book.author, book.type, book.search, book.topic, book.summary,
        book.aliases, relationNames.get(book.id),
        ...book.categories, ...book.periods));
    const compare = {
      title: (a, b) => collator.compare(a.title, b.title),
      author: (a, b) => collator.compare(a.author, b.author),
      year: (a, b) => (a.firstYear || a.editionYear || Infinity) - (b.firstYear || b.editionYear || Infinity),
      level: (a, b) => bookTypes.indexOf(a.level) - bookTypes.indexOf(b.level)
    }[sorting.value];
    if (compare) results.sort((a, b) => compare(a, b) || collator.compare(a.title, b.title));
    const start = reset ? 0 : list.children.length;
    if (reset) list.replaceChildren();
    const shown = Math.min(results.length, limit);
    list.append(...results.slice(start, shown).map(card));
    more.hidden = shown >= results.length;
    status.textContent = results.length ? results.length + " kitap bulundu, " + shown + " kitap gösteriliyor."
      : "Aramanızla eşleşen kitap bulunamadı.";
    if (!reset) list.children[start]?.querySelector("h3 a")?.focus();
  }

  function showDetail() {
    const book = byId.get(dedicatedBook ?? location.hash.slice(1));
    detail.hidden = !book;
    detail.replaceChildren();
    if (!book) return;
    const article = element("article", "card body collection-entry");
    article.id = book.id;
    const title = element(dedicatedBook ? "h1" : "h2", "", book.title);
    title.tabIndex = -1;
    article.append(cover(book, title), element("p", "", book.summary));
    if (!dedicatedBook) article.append(link("Bağımsız kitap sayfası", book.detailUrl));
    article.append(favoriteButton(book), readingControl(book));
    const facts = element("dl", "facts book-facts");
    const authorLabels = { editor: "Editör", source: "Metin ve hazırlayan", compiler: "Hazırlayan" };
    for (const [label, value] of [
      [authorLabels[book.authorRole] ?? "Yazar", book.author],
      ["Konu", book.topic], ["Dönemler", book.periods.join(" · ")], ["Kategoriler", book.categories.join(" · ")],
      ["Eser türü", book.type], ["Okuma seviyesi (editoryal)", book.level], ["Yayınevi", book.publisher], ["İlk yayın yılı", book.firstYear],
      ["İncelenen baskı yılı", book.editionYear], ["ISBN", book.isbn], ["Sayfa sayısı", book.pageCount], ["Özgün dil", book.originalLanguage],
      ["Çevirmen", book.translator], ["Cilt veya yayın notu", book.editionNote]
    ]) {
      if (value) facts.append(element("dt", "", label), element("dd", "", value));
    }
    article.append(facts);
    if (book.detail) {
      article.append(element("h3", "", "Kitabın konusu"),
        ...book.detail.split(/\n\s*\n/).map(paragraph => element("p", "", paragraph)));
    }
    const bio = element("div");
    article.append(bio);
    if (book.historians?.length) {
      const authors = book.author.split("; ");
      fetchCollection("tarihciler", {base: bookBase}).then(profiles => {
        for (const profile of profiles) {
          if (!book.historians.some(item => item.url === profile.url) ||
              !authors.some(name => name === profile.title || profile.aliases?.includes(name))) continue;
          bio.append(element("h3", "", profile.title),
            element("p", "", profile.identity + " · " + profile.summary),
            link("Biyografi ve kaynakları", bookPath(profile.url)));
        }
      }).catch(() => bio.remove());
    } else {
      fetchCollection("kitap-yazarlari", {base: bookBase}).then(entries => {
        const author = entries.find(entry => entry.author === book.author);
        if (!author) return;
        bio.append(element("h3", "", "Yazar hakkında"), element("p", "", author.summary));
        const references = element("ul");
        author.sources.forEach((url, index) => {
          const item = element("li");
          item.append(link(author.author + " · Kaynak " + (index + 1), bookPath(url)));
          references.append(item);
        });
        bio.append(references);
      }).catch(() => {
        if (book.authorNote) bio.append(element("p", "", book.authorNote));
      });
    }
    if (books.some(entry => entry.id !== book.id && entry.author === book.author)) {
      const authorLink = element("p");
      authorLink.append(link(book.author + " · Katalogdaki eserleri",
        bookPath("kitaplar.html?q=" + encodeURIComponent(book.author) + "#kutuphane")));
      article.append(authorLink);
    }
    const sources = element("ul");
    for (const [label, url] of [
      [book.source.title, book.source.url],
      ...(book.sources ?? []),
      ...(book.historians?.map(profile => [profile.title + " · Tarihçi profili", profile.url]) ??
        [["İlgili tarihçi profili", book.historian]]),
      ["İlgili Türk Mirası içeriği", book.related],
      ["Baskı kapağının kaynak sayfası", book.cover?.sourcePage],
      [[book.archivalCover?.label, book.archivalCover?.license].filter(Boolean).join(" · "), book.archivalCover?.imageSource]
    ]) {
      if (!url) continue;
      const item = element("li");
      item.append(link(label, bookPath(url)));
      sources.append(item);
    }
    article.append(element("h3", "", "Kaynaklar"), sources,
      link("Kataloğa dön", dedicatedBook ? "../kitaplar.html#kutuphane" : "#kutuphane"));
    detail.append(article);
    Promise.all([fetchCollection("komutanlar", {base: bookBase}), fetchCollection("devletler", {base: bookBase})]).then(([commanders, states]) => {
      if (!article.isConnected) return;
      const relations = [...commanders.filter(profile => book.commanderIds?.includes(profile.id)),
        ...states.filter(state => book.stateIds?.includes(state.id))];
      for (const record of relations) {
        const item = element("li");
        item.append(link(record.title, bookPath(record.url)));
        sources.append(item);
      }
    }).catch(() => {});
    if (!dedicatedBook) {
      title.focus({ preventScroll: true });
      article.scrollIntoView({ block: "start" });
    }
  }

  if (dedicatedBook) {
    showDetail();
    return;
  }
  document.querySelector("#book-total").textContent = books.length + " kitap";
  Promise.all([fetchCollection("komutanlar"), fetchCollection("devletler")]).then(([commanders, states]) => {
    for (const book of books) relationNames.set(book.id, [
      ...commanders.filter(row => book.commanderIds?.includes(row.id)),
      ...states.filter(row => book.stateIds?.includes(row.id))
    ].map(row => row.title).join(" "));
    if (search.value) render(true);
  }).catch(() => {});
  fetchCollection("kitap-okumalari").then(groups => {
    for (const [kind, selector] of [["collection", "#kitap-koleksiyonlari"], ["guide", "#okuma-rehberleri"]]) {
      const section = document.querySelector(selector);
      const container = section.querySelector(".book-editorial-list");
      for (const group of groups.filter(row => row.kind === kind)) {
        const entry = element("details", "book-editorial");
        entry.append(element("summary", "", group.title), element("p", "", group.description));
        const reading = element(kind === "guide" ? "ol" : "ul");
        for (const item of group.books) {
          const book = byId.get(item.id);
          if (!book) continue;
          const row = element("li");
          row.append(link(book.title, book.detailUrl));
          if (item.why) row.append(document.createTextNode(" · " + item.why));
          reading.append(row);
        }
        entry.append(reading);
        container.append(entry);
      }
      section.hidden = false;
    }
  }).catch(() => {});
  search.value = new URLSearchParams(location.search).get("q") ?? "";
  more.addEventListener("click", () => { limit += pageSize; render(false); });
  search.addEventListener("input", () => render(true));
  filters.addEventListener("change", () => render(true));
  window.addEventListener("hashchange", showDetail);
  filters.hidden = false;
  render(true);
  showDetail();
}

if (dedicatedBook) fetchCollection("kitaplar", {base: bookBase}).then(books => initBooks(books)).catch(() => {});
else loadCollection("book-catalog", "kitaplar", initBooks);
