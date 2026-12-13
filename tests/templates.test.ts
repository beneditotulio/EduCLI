import { mkdtemp, readFile, rm } from "fs/promises";
import os from "os";
import path from "path";
import { describe, expect, it } from "vitest";
import { generateHtmlFile } from "../src/generators/htmlGenerator";
import { generateLessonContent } from "../src/services/contentService";
import { renderMarkdownLesson } from "../src/templates/markdownTemplate";
import { renderHtmlLesson } from "../src/templates/htmlTemplate";

function buildLesson(language: "pt" | "en" = "pt") {
  return generateLessonContent({
    title: "Introdução à Programação",
    level: "beginner",
    language,
    slug: "introducao-a-programacao",
  });
}

describe("lesson templates", () => {
  it("renders numbered exercises and numbered questions in Markdown", () => {
    const markdown = renderMarkdownLesson(buildLesson());

    expect(markdown).toContain("1. Exercício 1:");
    expect(markdown).toContain("2. Exercício 2:");
    expect(markdown).toContain("3. Exercício 3:");
    expect(markdown).toContain("Questão 1 ");
    expect(markdown).not.toContain("[object Object]");
  });

  it("renders an interactive quiz and external stylesheet", () => {
    const html = renderHtmlLesson(buildLesson());

    expect(html).toContain('href="styles.css"');
    expect(html).toContain('src="quiz.js"');
    expect(html).toContain('type="radio"');
    expect(html).toContain('id="check-quiz"');
    expect(html).not.toContain("[object Object]");
  });

  it("writes the HTML, CSS and JavaScript assets together", async () => {
    const outputRoot = await mkdtemp(path.join(os.tmpdir(), "educli-template-"));

    try {
      await generateHtmlFile(buildLesson(), outputRoot);
      const lessonDir = path.join(outputRoot, "introducao-a-programacao");

      const html = await readFile(path.join(lessonDir, "index.html"), "utf8");
      const css = await readFile(path.join(lessonDir, "styles.css"), "utf8");
      const javascript = await readFile(path.join(lessonDir, "quiz.js"), "utf8");

      expect(html).toContain('href="styles.css"');
      expect(css).toContain(".quiz-question");
      expect(javascript).toContain("checkButton");
    } finally {
      await rm(outputRoot, { recursive: true, force: true });
    }
  });
});
