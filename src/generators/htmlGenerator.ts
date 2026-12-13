import { promises as fs } from "fs";
import path from "path";
import { LessonContent } from "../services/contentService";
import { renderHtmlLesson } from "../templates/htmlTemplate";
import { lessonStyles, quizScript } from "./assetContent";

export async function generateHtmlFile(lesson: LessonContent, outputRoot: string): Promise<string> {
  const lessonDir = path.join(outputRoot, lesson.slug);
  await fs.mkdir(lessonDir, { recursive: true });

  const htmlContent = renderHtmlLesson(lesson);
  const targetPath = path.join(lessonDir, "index.html");

  await Promise.all([
    fs.writeFile(targetPath, htmlContent, { encoding: "utf8" }),
    fs.writeFile(path.join(lessonDir, "styles.css"), lessonStyles, { encoding: "utf8" }),
    fs.writeFile(path.join(lessonDir, "quiz.js"), quizScript, { encoding: "utf8" }),
  ]);

  return targetPath;
}

