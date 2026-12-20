"use strict";

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

loadCollection("quiz", "quiz", (records, list) => {
  const storageKey = "turk-mirasi-quiz-best";
  const setup = element("form", "filters quiz-setup");
  const count = element("select");
  const difficulty = element("select");
  const play = element("div");
  const best = element("p");
  best.setAttribute("role", "status");
  count.append(...[10, 20, 50].map(value => new Option(value + " soru", value)));
  difficulty.append(...["Karışık", "Kolay", "Orta", "Zor"].map(value => new Option(value, value)));
  const countLabel = element("label", "", "Uzunluk");
  const difficultyLabel = element("label", "", "Zorluk");
  countLabel.append(count);
  difficultyLabel.append(difficulty);
  const start = element("button", "button primary", "Testi başlat");
  start.type = "submit";
  setup.append(countLabel, difficultyLabel, start);
  list.append(setup, best, play);
  const previous = new Map();

  function updateBest() {
    const points = readPreference(storageKey, {})?.[difficulty.value + "-" + count.value];
    best.textContent = Number.isInteger(points) ? "Bu ayarda en yüksek puan: %" + points : "Bu ayarla henüz kayıtlı puan yok.";
  }

  function run(questions, setting) {
    const answers = [];
    let correct = 0;
    const score = element("p");
    const correctCount = element("span", "quiz-correct");
    const incorrectCount = element("span", "quiz-incorrect");
    score.setAttribute("role", "status");
    const progress = element("progress");
    progress.max = questions.length;
    progress.setAttribute("aria-label", "Yanıtlanan soru sayısı");
    const stage = element("div");
    play.replaceChildren(score, progress, stage);
    function update() {
      progress.value = answers.length;
      correctCount.textContent = correct + " doğru";
      incorrectCount.textContent = (answers.length - correct) + " yanlış";
      score.replaceChildren(answers.length + "/" + questions.length + " yanıt · ", correctCount, " · ", incorrectCount);
    }

    function finish() {
      const percent = Math.round(correct / questions.length * 100);
      const existing = readPreference(storageKey, {});
      const scores = existing && typeof existing === "object" && !Array.isArray(existing) ? existing : {};
      scores[setting] = Math.max(scores[setting] || 0, percent);
      const saved = savePreference(storageKey, scores);
      updateBest();
      const heading = element("h3", "", "Sonuç · %" + percent);
      heading.tabIndex = -1;
      const restart = element("button", "button primary", "Yeni test başlat");
      restart.type = "button";
      restart.addEventListener("click", () => setup.requestSubmit());
      stage.replaceChildren(heading);
      if (!saved) stage.append(element("p", "", "Puan tarayıcıya kaydedilemedi."));
      const mistakes = answers.filter(answer => !answer.isCorrect);
      if (mistakes.length) {
        const feedback = element("ol", "quiz-review");
        for (const { question, selected } of mistakes) {
          const item = element("li");
          item.append(element("strong", "", question.question),
            element("p", "", "Yanıtınız: " + selected + " · Doğru yanıt: " + question.options[question.answer]),
            element("p", "", question.explanation));
          item.append(link("İlgili makale ve kaynakça", question.article));
          feedback.append(item);
        }
        stage.append(element("h4", "", "Yanlış yanıtların açıklamaları"), feedback);
      }
      stage.append(restart);
      heading.focus();
    }

    function showQuestion() {
      update();
      const question = questions[answers.length];
      if (!question) return finish();
      const form = element("form", "quiz-question");
      const field = element("fieldset");
      const legend = element("legend");
      legend.tabIndex = -1;
      legend.textContent = (answers.length + 1) + ". " + question.question;
      field.append(legend);
      const options = shuffle(question.options);
      options.forEach((option, index) => {
        const label = element("label", "quiz-option");
        const input = element("input");
        input.type = "radio";
        input.name = "answer";
        input.value = String(index);
        input.required = true;
        label.append(input, element("span", "", option));
        field.append(label);
      });
      const next = element("button", "button primary", answers.length + 1 === questions.length ? "Sonucu göster" : "Sonraki soru");
      next.type = "submit";
      form.append(element("p", "eyebrow", question.category + " · " + question.difficulty), field, next);
      form.addEventListener("submit", event => {
        event.preventDefault();
        const choice = new FormData(form).get("answer");
        if (choice === null) return;
        const selected = options[Number(choice)];
        const isCorrect = selected === question.options[question.answer];
        correct += Number(isCorrect);
        answers.push({ question, selected, isCorrect });
        showQuestion();
      });
      stage.replaceChildren(form);
      legend.focus();
    }

    showQuestion();
  }

  setup.addEventListener("change", updateBest);
  setup.addEventListener("submit", event => {
    event.preventDefault();
    const pool = records.filter(record => difficulty.value === "Karışık" || record.difficulty === difficulty.value);
    const setting = difficulty.value + "-" + count.value;
    const questions = shuffle(pool).slice(0, Number(count.value));
    const signature = questions.map(item => item.id).join(",");
    if (signature === previous.get(setting) && questions.length > 1) questions.push(questions.shift());
    previous.set(setting, questions.map(item => item.id).join(","));
    run(questions, setting);
  });
  updateBest();
});
