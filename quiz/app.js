// The question array supplied with the starter
const questions = [
  {text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0},
  {text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0},
  {text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1}
];
let index = 0, score = 0, answered = false;
let picks = []; // what was chosen for each question, for the review at the end

const $ = id => document.getElementById(id);
const questionEl = $('question'), answersEl = $('answers'), feedbackEl = $('feedback');
const nextBtn = $('next'), counterEl = $('counter'), progressEl = $('progress');

function drawProgress() {
  progressEl.replaceChildren();
  questions.forEach((q, i) => {
    const dot = document.createElement('li');
    let state = 'Not answered';
    if (i < picks.length) {
      const right = picks[i] === q.answer;
      dot.className = right ? 'right' : 'wrong';
      state = right ? 'Correct' : 'Incorrect';
    } else if (i === index) {
      dot.className = 'current';
      state = 'Current';
    }
    dot.textContent = 'Question ' + (i + 1) + ': ' + state;
    progressEl.append(dot);
  });
}

function render() {
  const q = questions[index];
  answered = false;
  counterEl.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(questions.length).padStart(2, '0');
  questionEl.textContent = q.text;
  feedbackEl.textContent = '';
  feedbackEl.className = 'feedback';
  answersEl.replaceChildren();
  q.choices.forEach((choice, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'choice';
    const key = document.createElement('span');
    key.className = 'key';
    key.textContent = i + 1;
    key.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.textContent = choice;
    button.append(key, label);
    button.onclick = () => choose(i);
    answersEl.append(button);
  });
  nextBtn.textContent = index === questions.length - 1 ? 'See my score' : 'Next question';
  drawProgress();
}

function choose(i) {
  if (answered) return; // each question counts only once
  answered = true;
  const q = questions[index];
  const right = i === q.answer;
  if (right) score++;
  picks.push(i);
  const buttons = answersEl.querySelectorAll('button');
  buttons.forEach((b, n) => {
    b.disabled = true;
    if (n === q.answer) b.classList.add('is-answer');
  });
  if (!right) buttons[i].classList.add('is-wrong');
  feedbackEl.className = 'feedback ' + (right ? 'right' : 'wrong');
  feedbackEl.textContent = right ? 'Correct.' : 'Incorrect. The answer is ' + q.choices[q.answer] + '.';
  drawProgress();
  nextBtn.focus();
}

function next() {
  if (!answered) {
    feedbackEl.className = 'feedback nudge';
    feedbackEl.textContent = 'Pick an answer first.';
    return;
  }
  if (index < questions.length - 1) {
    index++;
    render();
    answersEl.querySelector('button').focus();
  } else {
    showScore();
  }
}

function showScore() {
  $('play').hidden = true;
  $('result').hidden = false;
  const scoreEl = $('score');
  scoreEl.replaceChildren();
  const big = document.createElement('span');
  big.className = 'big';
  big.textContent = score + '/' + questions.length;
  const words = ['Keep practising.', 'A start.', 'Nearly there.', 'Full marks.'];
  scoreEl.append(big, 'You scored ' + score + ' out of ' + questions.length + '. ' + words[score]);
  const review = $('review');
  review.replaceChildren();
  questions.forEach((q, i) => {
    const li = document.createElement('li');
    const right = picks[i] === q.answer;
    li.className = right ? 'right' : 'wrong';
    li.textContent = q.text + ' You said ' + q.choices[picks[i]] + (right ? '. Correct.' : '. The answer is ' + q.choices[q.answer] + '.');
    review.append(li);
  });
  progressEl.hidden = true;
  scoreEl.focus();
}

function restart() {
  index = 0; score = 0; picks = [];
  $('result').hidden = true;
  $('play').hidden = false;
  progressEl.hidden = false;
  render();
  answersEl.querySelector('button').focus();
}

nextBtn.onclick = next;
$('restart').onclick = restart;

// Keyboard: 1-3 picks an answer, Enter moves on
document.addEventListener('keydown', e => {
  if ($('play').hidden || e.altKey || e.ctrlKey || e.metaKey) return;
  const n = Number(e.key);
  if (n >= 1 && n <= questions[index].choices.length) choose(n - 1);
  else if (e.key === 'Enter' && answered && document.activeElement !== nextBtn) next();
});

render();
