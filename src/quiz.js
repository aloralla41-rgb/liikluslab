export function shuffle(list, rand = Math.random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createQuiz(questions, { topic = null, limit = 10, rand } = {}) {
  const pool = topic ? questions.filter(q => q.topic === topic) : questions;
  return { items: shuffle(pool, rand).slice(0, limit), index: 0, answers: [] };
}

export function currentQuestion(quiz) {
  return quiz.items[quiz.index] ?? null;
}

export function answer(quiz, choice) {
  const q = currentQuestion(quiz);
  if (!q) throw new Error("Quiz is finished");
  const correct = choice === q.answer;
  return { ...quiz, index: quiz.index + 1, answers: [...quiz.answers, { id: q.id, choice, correct }] };
}

export function isFinished(quiz) {
  return quiz.index >= quiz.items.length;
}

export function score(quiz, passMark = 0.8) {
  const total = quiz.items.length;
  const right = quiz.answers.filter(a => a.correct).length;
  return { right, total, passed: total > 0 && right / total >= passMark };
}
