// One explicit function per operation
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return a / b; }

const inputA = document.getElementById('a');
const inputB = document.getElementById('b');
const result = document.getElementById('result');
const history = document.getElementById('history');
const empty = document.getElementById('empty');
const symbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };

function show(text, isError) {
  result.textContent = text;
  result.classList.toggle('error', Boolean(isError));
}

// Round away float noise such as 0.1 + 0.2 = 0.30000000000000004
function tidy(n) {
  return Number.isInteger(n) ? n : Math.round(n * 1e10) / 1e10;
}

function calculate(op) {
  const a = inputA.value, b = inputB.value;
  // A number input gives '' for empty and for text it cannot read
  if (a.trim() === '' || b.trim() === '') {
    const missing = a.trim() === '' ? inputA : inputB;
    show('Enter a number in ' + (missing === inputA ? 'A' : 'B') + '.', true);
    missing.focus();
    return;
  }
  const x = Number(a), y = Number(b);
  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    show('Numbers only, please.', true);
    return;
  }

  let answer;
  switch (op) {
    case '+': answer = add(x, y); break;
    case '-': answer = subtract(x, y); break;
    case '*': answer = multiply(x, y); break;
    case '/':
      if (y === 0) {
        show('Cannot divide by zero.', true);
        inputB.focus();
        return;
      }
      answer = divide(x, y);
      break;
    default:
      return;
  }
  if (!Number.isFinite(answer)) {
    show('Too large to show.', true);
    return;
  }
  const line = x + ' ' + symbols[op] + ' ' + y + ' = ' + tidy(answer);
  show(line);
  print(line);
}

function print(line) {
  const item = document.createElement('li');
  item.textContent = line;
  history.prepend(item);
  while (history.children.length > 8) history.lastChild.remove();
  empty.hidden = true;
}

document.getElementById('operations').onclick = e => {
  const button = e.target.closest('button');
  if (button) calculate(button.dataset.op);
};

// Keyboard: + - * / run an operation while typing in A or B, Esc clears
[inputA, inputB].forEach(input => {
  input.addEventListener('keydown', e => {
    if (symbols[e.key] && !(e.key === '-' && input.value === '')) {
      e.preventDefault(); // keep the sign out of the box; a leading minus is still allowed
      calculate(e.key);
    }
  });
});

function clearAll() {
  inputA.value = '';
  inputB.value = '';
  show('Ready');
  inputA.focus();
}
document.getElementById('clear').onclick = clearAll;
document.addEventListener('keydown', e => { if (e.key === 'Escape') clearAll(); });
