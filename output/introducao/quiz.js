(function () {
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
})();