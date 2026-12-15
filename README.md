# liikluslab

A small driving-theory practice site. Pick a topic, answer multiple-choice questions, and see your score at the end. It runs in any browser with no build step.

## Run

Open `index.html` directly, or serve the folder:

```
npx serve .
```

## Structure

`index.html` is the page, `src/app.js` drives the quiz, `src/quiz.js` holds the quiz logic, `data/questions.js` holds the sample questions, and `src/styles.css` is the styling. Tests for the quiz logic are in `test/quiz.test.js` (`node --test`).
