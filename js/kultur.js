"use strict";

loadCollection("culture", "kultur", (records, list) => {
  for (const entry of records) {
    const card = element("article", "card");
    const body = element("div", "body");
    body.append(element("p", "eyebrow", entry.category), element("h3", "", entry.title),
      element("p", "", entry.summary), detailLink("Detay sayfası", entry.url));
    card.append(picture(entry), body);
    list.append(card);
  }
});
