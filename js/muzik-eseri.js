"use strict";

function musicCover(record) {
  const figure = element("figure", "music-cover");
  const base = document.querySelector("[data-music-id]") ? "../" : "";
  function showPlaceholder() {
    const motif = picture({ image: base + "img/muzik-motif.svg", alt: "" });
    const caption = element("figcaption");
    const tags = [record.type, ...(record.collections ?? [])].join(" ");
    figure.dataset.musicVisual = /asker|marş|milliyet/i.test(tags) ? "march" :
      /halk|türkü|aşık|âşık/i.test(tags) ? "folk" : "archive";
    caption.append(element("strong", "", record.title),
      element("span", "", record.artist), element("small", "", "Temsili müzik görseli"));
    figure.replaceChildren(motif, caption);
  }
  if (record.imageStatus === "licensed" && record.artwork?.image) {
    const imageUrl = record.artwork.image.startsWith("https://")
      ? record.artwork.image : base + record.artwork.image;
    const image = picture({ image: imageUrl, alt: record.artwork.alt ?? record.title });
    if (record.artwork.width && record.artwork.height) {
      image.width = record.artwork.width;
      image.height = record.artwork.height;
    }
    image.classList.add("music-cover-image");
    image.addEventListener("error", showPlaceholder, { once: true });
    figure.append(image);
    if (record.artwork.label) {
      const caption = element("figcaption", "music-image-credit");
      caption.append(element("span", "", record.artwork.label));
      if (record.artwork.imageSource) caption.append(link(record.artwork.credit + " · " + record.artwork.license, record.artwork.imageSource));
      figure.append(caption);
    }
  } else showPlaceholder();
  return figure;
}

if (document.querySelector("#music-detail-list")) loadCollection("music-detail", "turkuler", (records, article) => {
  const legacyId = article.dataset.musicId;
  const id = legacyId ?? new URLSearchParams(location.search).get("eser");
  const record = records.find(entry => entry.id === id);
  const title = document.querySelector("main h1");

  if (!record) {
    title.textContent = "Eser bulunamadı";
    article.append(link("Türk Müziği arşivine dön", legacyId ? "../halk-muzigi.html" : "halk-muzigi.html"));
    return;
  }

  title.textContent = record.title;
  document.title = record.title + " | Türk Mirası";
  const facts = element("dl", "facts music-facts");
  for (const [label, value] of [
    ["İcracı", record.artist],
    ["Eser türü", record.type],
    ["Koleksiyonlar", record.collections?.join(" · ")],
    ["Tematik etiketler", record.tags?.join(" · ")],
    [record.detailReview?.region === "theme_context" ? "Konu coğrafyası" : "Yöre veya kültürel bölge", record.region],
    ["Albüm", record.album],
    ["Bu kaydın katalog yayın yılı", record.recordingYear],
    ["Yayıncının belirttiği önceki albüm yılı", record.earlierReleaseYear],
    ["Besteci", record.composer],
    ["Düzenleyen", record.arranger],
    ["Söz yazarı", record.lyricist],
    ["Kaynak kişi", record.informant],
    ["Derleyen", record.collector],
    ["TRT repertuvar no", record.repertoireNumber],
    ["Arşiv parça kodu", record.catalogTrackCode]
  ]) {
    if (value) facts.append(element("dt", "", label), element("dd", "", value));
  }
  article.classList.add("music-detail");
  article.append(musicCover(record), facts);
  if (record.creditsNote) article.append(element("p", "", record.creditsNote));
  for (const [label, value] of [
    ["Kültürel bağlam", record.description ?? record.summary],
    ["Kültürel önemi", record.culturalSignificance],
    ["Belgelenmiş eser hikâyesi", record.documentedStory]
  ]) {
    if (value) article.append(element("h2", "", label), element("p", "", value));
  }
  if (record.listeningUrl) {
    const listening = element("p");
    listening.append(link(record.listeningReview?.status === "challenge" || record.listeningReview?.httpStatus === 403
      ? "Kayıt sayfasını aç (erişim doğrulanamadı)"
      : record.listeningReview?.status === "album_source"
      ? "Albümün parça listesinde dinle" : "Eserin yasal dinleme sayfasını aç", record.listeningUrl));
    if (record.listeningReview?.notes && record.listeningReview.status === "challenge") {
      listening.append(" · ", link("Parça listesi ve albüm notları (PDF, ses içermez)", record.listeningReview.notes));
    }
    article.append(listening);
  }
  for (const alternative of record.listeningLinks ?? []) {
    const listening = element("p");
    listening.append(link(alternative.title, alternative.url));
    article.append(listening);
  }
  if (record.relatedWork) {
    const related = element("p");
    related.append(link(record.relatedWork.relation + " · " + record.relatedWork.title, record.relatedWork.url));
    article.append(related);
  }
  const sources = element("ul");
  for (const source of record.source) {
    const item = element("li");
    item.append(link(record.listeningReview?.status === "challenge" && source.url.startsWith("https://folkways.si.edu/") ? source.title + " (erişim doğrulanamadı)" : source.title, source.url));
    sources.append(item);
  }
  if (record.artwork?.sourcePage) {
    const item = element("li");
    item.append(link(record.artwork.status === "official_external"
      ? "Albüm görselinin kaynak sayfası" : "Albümün yayın sayfası", record.artwork.sourcePage));
    sources.append(item);
  }
  article.append(element("h2", "", "Kaynaklar"), sources);
}, document.querySelector("[data-music-id]") ? "../" : "");
