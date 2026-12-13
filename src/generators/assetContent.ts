export const lessonStyles = `:root {
  color-scheme: light;
  --background: #eef3f8;
  --surface: #ffffff;
  --surface-muted: #f7fafc;
  --text: #172033;
  --muted: #607089;
  --primary: #3157d5;
  --primary-dark: #2542a3;
  --success: #18794e;
  --success-bg: #eaf7f1;
  --danger: #b42318;
  --danger-bg: #fff0ee;
  --border: #dbe4ef;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 1.5rem;
  background: var(--background);
  color: var(--text);
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  line-height: 1.65;
}

.lesson {
  width: min(960px, 100%);
  margin: 0 auto;
  padding: clamp(1.25rem, 4vw, 2.5rem);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  box-shadow: 0 16px 40px rgba(23, 32, 51, 0.08);
}

header {
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--border);
}

h1,
h2 {
  line-height: 1.2;
  color: var(--text);
}

h1 {
  margin: 0 0 0.5rem;
  font-size: clamp(1.8rem, 5vw, 2.75rem);
}

h2 {
  margin: 0 0 1rem;
  font-size: 1.35rem;
}

.meta {
  color: var(--muted);
  font-size: 0.92rem;
}

.section {
  margin-top: 1.75rem;
}

.quiz-toolbar,
.quiz-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.quiz-toolbar {
  justify-content: space-between;
  margin-bottom: 1rem;
  padding: 0.85rem 1rem;
  background: var(--surface-muted);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.quiz-progress {
  color: var(--muted);
  font-weight: 700;
}

button {
  min-height: 44px;
  padding: 0.65rem 1rem;
  border: 0;
  border-radius: 9px;
  background: var(--primary);
  color: #ffffff;
  font: inherit;
  font-weight: 750;
  cursor: pointer;
}

button:hover {
  background: var(--primary-dark);
}

button:focus-visible,
.quiz-option:has(input:focus-visible) {
  outline: 3px solid rgba(49, 87, 213, 0.28);
  outline-offset: 2px;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

button.secondary {
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
}

.quiz {
  display: grid;
  gap: 1rem;
}

.quiz-question {
  min-width: 0;
  margin: 0;
  padding: 1rem;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface);
}

.quiz-question legend {
  width: 100%;
  padding: 0 0.25rem;
}

.quiz-meta {
  display: block;
  margin-bottom: 0.35rem;
  color: var(--muted);
  font-size: 0.82rem;
  font-weight: 750;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.question-text {
  display: block;
  font-weight: 800;
}

.quiz-options {
  display: grid;
  gap: 0.55rem;
  margin-top: 0.8rem;
}

.quiz-option {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 9px;
  cursor: pointer;
  transition: border-color 150ms ease, background 150ms ease, transform 150ms ease;
}

.quiz-option:hover {
  border-color: var(--primary);
  background: #f7f9ff;
  transform: translateY(-1px);
}

.quiz-option input {
  flex: 0 0 auto;
  margin-top: 0.35rem;
  accent-color: var(--primary);
}

.quiz-question.is-correct {
  border-color: var(--success);
  background: var(--success-bg);
}

.quiz-question.is-wrong {
  border-color: var(--danger);
  background: var(--danger-bg);
}

.quiz-question.is-correct .quiz-option:has(input:checked),
.quiz-question.is-wrong .quiz-option:has(input:checked) {
  font-weight: 750;
}

.quiz-option.is-correct-answer {
  border-color: var(--success);
  background: var(--success-bg);
  font-weight: 750;
}

.quiz-option.is-wrong-answer {
  border-color: var(--danger);
  background: var(--danger-bg);
  font-weight: 750;
}

.quiz-feedback {
  min-height: 1.4em;
  margin: 0.75rem 0 0;
  font-weight: 750;
}

.quiz-result {
  margin-top: 1rem;
  padding: 1rem;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface-muted);
  font-size: 1.05rem;
  font-weight: 800;
  text-align: center;
}

@media (max-width: 640px) {
  body {
    padding: 0;
  }

  .lesson {
    border: 0;
    border-radius: 0;
  }

  .quiz-toolbar {
    align-items: flex-start;
  }

  .quiz-actions,
  .quiz-actions button {
    width: 100%;
  }
}

@media print {
  body {
    padding: 0;
    background: #ffffff;
  }

  .lesson {
    width: 100%;
    border: 0;
    box-shadow: none;
  }

  .quiz-toolbar,
  .quiz-actions,
  .quiz-feedback,
  .quiz-result {
    display: none;
  }

  .quiz-question {
    break-inside: avoid;
  }
}`;

export const quizScript = `(function () {
  var quiz = document.getElementById("quiz");
  if (!quiz) return;

  var isPortuguese = document.documentElement.lang === "pt";
  var questions = Array.prototype.slice.call(document.querySelectorAll(".quiz-question"));
  var checkButton = document.getElementById("check-quiz");
  var resetButton = document.getElementById("reset-quiz");
  var progress = document.getElementById("quiz-progress");
  var result = document.getElementById("quiz-result");

  function getAnsweredCount() {
    return questions.filter(function (question) {
      return question.querySelector("input:checked");
    }).length;
  }

  function updateProgress() {
    var answered = getAnsweredCount();
    progress.textContent = isPortuguese
      ? answered + " de " + questions.length + " respondidas"
      : answered + " of " + questions.length + " answered";
    checkButton.disabled = answered !== questions.length;
  }

  quiz.addEventListener("change", updateProgress);

  checkButton.addEventListener("click", function () {
    var score = 0;

    questions.forEach(function (question) {
      var correctId = question.getAttribute("data-correct-option");
      var selected = question.querySelector("input:checked");
      var feedback = question.querySelector(".quiz-feedback");
      var selectedId = selected ? selected.value : "";
      var isCorrect = selectedId === correctId;

      question.classList.remove("is-correct", "is-wrong");
      question.classList.add(isCorrect ? "is-correct" : "is-wrong");

      question.querySelectorAll("input").forEach(function (input) {
        var option = input.closest(".quiz-option");
        option.classList.remove("is-correct-answer", "is-wrong-answer");
        if (input.value === correctId) {
          option.classList.add("is-correct-answer");
        } else if (input.checked) {
          option.classList.add("is-wrong-answer");
        }
        input.disabled = true;
      });

      if (isCorrect) {
        score += 1;
        feedback.textContent = isPortuguese ? "Correto!" : "Correct!";
      } else {
        feedback.textContent = isPortuguese
          ? "Resposta incorreta."
          : "Incorrect answer.";
      }
    });

    result.hidden = false;
    result.textContent = isPortuguese
      ? "Resultado: " + score + " de " + questions.length + " respostas corretas."
      : "Score: " + score + " out of " + questions.length + " correct answers.";
    checkButton.disabled = true;
  });

  resetButton.addEventListener("click", function () {
    questions.forEach(function (question) {
      question.classList.remove("is-correct", "is-wrong");
      question.querySelectorAll("input").forEach(function (input) {
        var option = input.closest(".quiz-option");
        option.classList.remove("is-correct-answer", "is-wrong-answer");
        input.checked = false;
        input.disabled = false;
      });
      question.querySelector(".quiz-feedback").textContent = "";
    });

    result.hidden = true;
    result.textContent = "";
    updateProgress();
  });

  updateProgress();
})();`;
