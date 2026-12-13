import Handlebars from "handlebars";
import { LessonContent } from "../services/contentService";

const templateSource = `
<!DOCTYPE html>
<html lang="{{language}}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{title}}</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <article class="lesson">
    <header>
      <h1>{{title}}</h1>
      <div class="meta">
        <span>
          {{#if isPortuguese}}
            Nível: {{levelLabelPt}}
          {{else}}
            Level: {{levelLabelEn}}
          {{/if}}
        </span>
        <span> | </span>
        <span>
          {{#if isPortuguese}}
            Idioma: Português
          {{else}}
            Language: English
          {{/if}}
        </span>
      </div>
    </header>

    <section class="section">
      <h2>{{sectionTitles.objectives}}</h2>
      <ul>
        {{#each learningObjectives}}
          <li>{{this}}</li>
        {{/each}}
      </ul>
    </section>

    <section class="section">
      <h2>{{sectionTitles.introduction}}</h2>
      <p>{{introduction}}</p>
    </section>

    <section class="section">
      <h2>{{sectionTitles.theory}}</h2>
      <p>{{theory}}</p>
    </section>

    <section class="section">
      <h2>{{sectionTitles.examples}}</h2>
      <ul>
        {{#each examples}}
          <li>{{this}}</li>
        {{/each}}
      </ul>
    </section>

    <section class="section">
      <h2>{{sectionTitles.exercises}}</h2>
      <ol>
        {{#each exercises}}
          <li>{{this}}</li>
        {{/each}}
      </ol>
    </section>

    <section class="section">
      <h2>{{sectionTitles.summary}}</h2>
      <p>{{summary}}</p>
    </section>

    <section class="section">
      <h2>{{sectionTitles.quiz}}</h2>
      <div class="quiz-toolbar">
        <div class="quiz-progress" id="quiz-progress" aria-live="polite"></div>
        <div class="quiz-actions">
          <button type="button" id="check-quiz" disabled>
            {{#if isPortuguese}}Verificar respostas{{else}}Check answers{{/if}}
          </button>
          <button type="button" id="reset-quiz" class="secondary">
            {{#if isPortuguese}}Recomeçar{{else}}Reset{{/if}}
          </button>
        </div>
      </div>
      <div id="quiz" class="quiz">
        {{#each quiz}}
          <fieldset class="quiz-question" data-correct-option="{{correctOptionId}}">
            <legend>
              <span class="quiz-meta">
                {{../sectionTitles.question}} {{addOne @index}} • {{../sectionTitles.difficulty}}: {{difficulty}}
              </span>
              <span class="question-text">{{question}}</span>
            </legend>
            <div class="quiz-options">
              {{#each options}}
                <label class="quiz-option">
                  <input type="radio" name="question-{{../id}}" value="{{id}}" />
                  <span>{{text}}</span>
                </label>
              {{/each}}
            </div>
            <p class="quiz-feedback" aria-live="polite"></p>
          </fieldset>
        {{/each}}
      </div>
      <div id="quiz-result" class="quiz-result" aria-live="polite" hidden></div>
    </section>
  </article>
  <script src="quiz.js" defer></script>
</body>
</html>
`;

Handlebars.registerHelper("addOne", (index: number) => index + 1);

const template = Handlebars.compile(templateSource.trim());

function getSectionTitles(language: string) {
  if (language === "pt") {
    return {
      objectives: "Objetivos de aprendizagem",
      introduction: "Introdução",
      theory: "Conteúdo teórico",
      examples: "Exemplos",
      exercises: "Exercícios práticos",
      summary: "Resumo da aula",
      quiz: "Questionário",
      question: "Questão",
      difficulty: "Dificuldade",
    };
  }

  return {
    objectives: "Learning objectives",
    introduction: "Introduction",
    theory: "Theory",
    examples: "Examples",
    exercises: "Practice exercises",
    summary: "Summary",
    quiz: "Quiz",
    question: "Question",
    difficulty: "Difficulty",
  };
}

function getLevelLabelPt(level: LessonContent["level"]): string {
  if (level === "beginner") return "iniciante";
  if (level === "intermediate") return "intermediário";
  return "avançado";
}

function getLevelLabelEn(level: LessonContent["level"]): string {
  if (level === "beginner") return "beginner";
  if (level === "intermediate") return "intermediate";
  return "advanced";
}

export function renderHtmlLesson(lesson: LessonContent): string {
  const sectionTitles = getSectionTitles(lesson.language);

  return template({
    ...lesson,
    isPortuguese: lesson.language === "pt",
    levelLabelPt: getLevelLabelPt(lesson.level),
    levelLabelEn: getLevelLabelEn(lesson.level),
    sectionTitles,
  });
}

