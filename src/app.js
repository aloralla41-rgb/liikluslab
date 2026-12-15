import { questions, topics } from "../data/questions.js";
import { createQuiz, currentQuestion, answer, isFinished, score } from "./quiz.js";

const app = document.getElementById("app");
let quiz = null;

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function showMenu() {
  app.replaceChildren(
    el("h2", { textContent: "Choose a topic" }),
    el("button", { textContent: "All topics", onclick: () => start(null) }),
    ...topics.map(t => el("button", { textContent: t[0].toUpperCase() + t.slice(1), onclick: () => start(t) }))
  );
}

function start(topic) {
  quiz = createQuiz(questions, { topic });
  showQuestion();
}

function showQuestion() {
  if (isFinished(quiz)) return showResult();
  const q = currentQuestion(quiz);
  app.replaceChildren(
    el("p", { className: "progress", textContent: `Question ${quiz.index + 1} of ${quiz.items.length}` }),
    el("h2", { textContent: q.text }),
    ...q.options.map((opt, i) => el("button", { className: "option", textContent: opt, onclick: () => pick(i) }))
  );
}

function pick(choice) {
  const q = currentQuestion(quiz);
  const buttons = app.querySelectorAll(".option");
  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === q.answer) b.classList.add("correct");
    else if (i === choice) b.classList.add("wrong");
  });
  quiz = answer(quiz, choice);
  app.append(el("button", { className: "next", textContent: "Next", onclick: showQuestion }));
}

function showResult() {
  const { right, total, passed } = score(quiz);
  app.replaceChildren(
    el("h2", { textContent: passed ? "Passed!" : "Keep practising" }),
    el("p", { textContent: `You got ${right} of ${total} correct.` }),
    el("button", { textContent: "Back to topics", onclick: showMenu })
  );
}

showMenu();
