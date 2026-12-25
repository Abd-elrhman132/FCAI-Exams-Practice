import { describe, expect, it } from "vitest";
import { softwareEngineering } from "./softwareEngineering";

describe("software engineering questions", () => {
  it("is grouped into chapters with valid questions", () => {
    expect(softwareEngineering.chapters?.map((chapter) => chapter.questions.length)).toEqual([
      20, 20, 20, 20, 30,
    ]);
    expect(softwareEngineering.questions).toHaveLength(110);
    expect(new Set(softwareEngineering.questions.map((question) => question.id)).size).toBe(110);

    for (const question of softwareEngineering.questions) {
      expect(question.options, question.id).toHaveLength(4);
      expect(new Set(question.options).size, question.id).toBe(4);
      expect(question.correctIndex, question.id).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex, question.id).toBeLessThan(4);
      expect(question.text.length, question.id).toBeGreaterThan(5);
      expect(question.explanation?.trim(), question.id).toBeTruthy();
    }
  });

  it("matches the answer key", () => {
    const answerKey = softwareEngineering.chapters?.map((chapter) =>
      chapter.questions.map((question) => "ABCD"[question.correctIndex]).join("")
    );

    expect(answerKey).toEqual([
      "ABCDABCDABCDABCDABCD",
      "ABCDABCDBCDABCDABCDA",
      "ABCDABCDABCDABCDABCD",
      "ABCDABCDABCDABCDABCD",
      "ABCDABCDABCDABCDABCDABCDABCDAB",
    ]);
  });
});
