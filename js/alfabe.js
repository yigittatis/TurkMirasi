"use strict";

loadCollection("alphabet", "alfabe", (letters, list, status) => {
  const search = document.querySelector("#alphabet-search");
  const cards = element("div", "alphabet-grid");
  const count = element("p", "status");
  count.setAttribute("role", "status");
  const exercise = element("section", "card body alphabet-exercise");
  const prompt = element("h2");
  const choices = element("div", "alphabet-choices");
  const feedback = element("p", "status");
  feedback.setAttribute("role", "status");
  const next = element("button", "button secondary", "Sonraki soru");
  next.type = "button";
  exercise.append(prompt, choices, feedback, next);
  list.append(count, cards, exercise);
  status.hidden = true;

  function filterLetters() {
    const results = letters.filter(letter =>
      matchesSearch(search.value, letter.sound, letter.code, letter.glyph, letter.detail));
    cards.replaceChildren(...results.map(letter => {
      const card = element("details", "card body alphabet-card");
      const title = element("summary");
      const glyph = element("span", "alphabet-glyph", letter.glyph);
      glyph.setAttribute("aria-hidden", "true");
      title.append(glyph, element("span", "", "U+" + letter.code));
      card.append(title, element("p", "collection-meta", letter.sound), element("p", "", letter.detail));
      return card;
    }));
    count.textContent = results.length ? results.length + " harf gösteriliyor." : "Eşleşen harf bulunamadı.";
  }

  let question = 0;
  function showQuestion() {
    const letter = letters[question];
    const options = [letter, letters[(question + 2) % letters.length], letters[(question + 5) % letters.length]];
    options.sort((a, b) => a.sound.localeCompare(b.sound, "tr"));
    prompt.textContent = "Alıştırma · U+" + letter.code + " hangi sesi gösterir?";
    const glyph = element("span", "alphabet-glyph", letter.glyph);
    glyph.setAttribute("aria-hidden", "true");
    prompt.append(" ", glyph);
    feedback.textContent = "";
    choices.replaceChildren(...options.map(option => {
      const button = element("button", "button secondary", option.sound);
      button.type = "button";
      button.addEventListener("click", () => {
        feedback.textContent = option === letter ? "Doğru. " + letter.detail : "Tekrar deneyin.";
      });
      return button;
    }));
  }
  search.addEventListener("input", filterLetters);
  next.addEventListener("click", () => {
    question = (question + 1) % letters.length;
    showQuestion();
    choices.firstElementChild.focus();
  });
  filterLetters();
  showQuestion();
});
