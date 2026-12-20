"use strict";

loadCollection("home-history", "ana-tarih", (records, list) => {
  const featured = [
    ["hun", "img/at.jpg", "Bozkırda atlı yaşamın temsili görseli"],
    ["gokturk", "img/alfabe.jpg", "Göktürk yazıtını çağrıştıran temsili taş anıt"],
    ["buyuk-selcuklu", "img/sanat.jpg", "Tarihî geometrik bezeme örneği"],
    ["cumhuriyet", "img/turkiye-bayragi.svg", "Türkiye Cumhuriyeti bayrağı"]
  ];
  list.append(...featured.flatMap(([id, image, alt], index) => {
    const record = records.find(period => period.id === id);
    if (!record) return [];
    const card = element("article", "card period-card");
    const body = element("div", "body");
    const number = element("span", "period-number", String(index + 1).padStart(2, "0"));
    number.setAttribute("aria-hidden", "true");
    const date = element("p", "eyebrow");
    date.append(number, record.years);
    const photo = picture({ image, alt });
    photo.width = 640;
    photo.height = 400;
    body.append(date, element("h3", "", record.title), element("p", "", record.summary),
      detailLink("Dönemi incele", record.url));
    card.append(photo, body);
    return card;
  }));
});

loadCollection("history", "tarih", (records, list, status) => {
  const filters = document.querySelector("#history-filters");
  const period = document.querySelector("#period");
  const search = document.querySelector("#history-search");

  function renderResults() {
    const filtered = records.filter(record => (!period.value || record.id === period.value)
      && matchesSearch(search.value, record.title, record.years, record.people,
        record.event, record.summary, record.detail));
    list.replaceChildren(...filtered.map(historyCard));
    status.textContent = filtered.length ? filtered.length + " dönem gösteriliyor." : "Aramanızla eşleşen dönem bulunamadı.";
  }

  for (const record of records) {
    period.append(new Option(record.title, record.id));
  }

  const selected = new URLSearchParams(location.search).get("donem");
  if (records.some(record => record.id === selected)) period.value = selected;
  search.addEventListener("input", renderResults);
  period.addEventListener("change", renderResults);
  filters.hidden = false;
  renderResults();
});

loadCollection("timeline", "devletler", (records, list) => {
  const states = records.filter(record => record.timeline?.scope === "fors-16")
    .sort((first, second) => first.timeline.start - second.timeline.start);
  for (const [index, state] of states.entries()) {
    const item = element("li", "state-timeline-item");
    const card = element("article", "state-timeline-card");
    const figure = element("figure");
    const image = picture(state);
    image.width = state.timeline.imageWidth;
    image.height = state.timeline.imageHeight ?? 200;
    figure.append(image, element("figcaption", "", state.category));

    const body = element("div", "state-timeline-body");
    const date = element("p", "state-timeline-date");
    const number = element("span", "", String(index + 1).padStart(2, "0"));
    number.setAttribute("aria-hidden", "true");
    date.append(number, state.years);
    const action = detailLink("Devleti İncele", state.url);
    action.setAttribute("aria-label", state.title + " — Devleti İncele");
    body.append(date, element("h3", "", state.title),
      element("p", "state-timeline-region", state.region),
      element("p", "", state.summary), action);
    card.append(figure, body);
    item.append(card);
    list.append(item);
  }
});

function historyCard(record) {
  const card = element("article", "card body");
  card.id = record.id;
  const title = element("h3");
  title.append(detailLink(record.title, record.url));
  card.append(element("p", "eyebrow", record.years), title, element("p", "", record.summary));
  if (record.people) card.append(element("p", "", "Şahsiyetler · " + record.people));
  if (record.event) {
    const detail = element("details");
    detail.append(element("summary", "", record.event), element("p", "", record.detail));
    card.append(detail);
  }
  return card;
}

loadCollection("states", "devletler", (records, list) => {
  for (const record of records) {
    const card = element("article", "card state-card");
    if (record.image) {
      const image = picture(record);
      if (record.timeline) image.classList.add("state-exhibit-image");
      card.append(image);
    }
    const body = element("div", "body");
    const heading = element("h3");
    heading.append(detailLink(record.title, record.url));
    body.append(element("p", "eyebrow", record.category), heading,
      element("p", "", record.years + " · " + record.region), element("p", "", record.summary),
      link("Başvuru kaynağı", record.source));
    card.append(body);
    list.append(card);
  }
});
