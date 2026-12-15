import test from "node:test";
import assert from "node:assert/strict";
import { questions } from "../data/questions.js";
import { createQuiz, answer, isFinished, score } from "../src/quiz.js";

test("filters by topic", () => {
  const quiz = createQuiz(questions, { topic: "signs" });
  assert.ok(quiz.items.every(q => q.topic === "signs"));
});

test("scores a perfect run as passed", () => {
  let quiz = createQuiz(questions, { limit: 5 });
  while (!isFinished(quiz)) quiz = answer(quiz, quiz.items[quiz.index].answer);
  assert.deepEqual(score(quiz), { right: 5, total: 5, passed: true });
});
