const list = document.getElementById('list');
const message = document.getElementById('message');
const input = document.getElementById('text');
const count = document.getElementById('count');
let tasks = [];
let lastDeleted = null; // { text, index } so a delete can be undone

// Supplied load helper: read saved tasks and keep only strings
try {
  const saved = JSON.parse(localStorage.getItem('practice-tasks') || '[]');
  if (Array.isArray(saved)) tasks = saved.filter(x => typeof x === 'string');
} catch {}

// Supplied save helper. I added try/catch so a full or blocked storage does not break the page.
function save() {
  try {
    localStorage.setItem('practice-tasks', JSON.stringify(tasks));
    return true;
  } catch {
    say('Could not save. Your browser storage may be full or turned off.');
    return false;
  }
}

function say(text, action) {
  message.replaceChildren(text);
  if (action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'link';
    button.textContent = action.label;
    button.onclick = action.run;
    message.append(' ', button);
  }
}

function render() {
  list.replaceChildren();
  tasks.forEach((text, index) => {
    const row = document.createElement('li');
    const label = document.createElement('span');
    label.className = 'task';
    label.textContent = text; // textContent: typed HTML stays plain text
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'delete';
    button.textContent = 'Delete';
    button.setAttribute('aria-label', 'Delete "' + text + '"');
    button.onclick = () => removeTask(index);
    row.append(label, button);
    list.append(row);
  });
  if (tasks.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = 'Nothing here yet.';
    list.append(empty);
  }
  count.textContent = tasks.length === 1 ? '1 task' : tasks.length + ' tasks';
}

function removeTask(index) {
  lastDeleted = { text: tasks[index], index };
  tasks.splice(index, 1);
  save();
  render();
  say('Deleted "' + lastDeleted.text + '".', { label: 'Undo', run: undoDelete });
  input.focus();
}

function undoDelete() {
  if (!lastDeleted) return;
  tasks.splice(lastDeleted.index, 0, lastDeleted.text);
  lastDeleted = null;
  save();
  render();
  say('Task restored.');
}

document.getElementById('form').onsubmit = e => {
  e.preventDefault();
  const text = input.value.trim();
  if (text === '') {
    say('Type something first. Blank tasks are not added.');
    input.value = '';
    input.focus();
    return;
  }
  tasks.push(text);
  if (save()) say('Added "' + text + '".');
  render();
  input.value = '';
  input.focus();
};

document.getElementById('today').textContent =
  new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
render();
