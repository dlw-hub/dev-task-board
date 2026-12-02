import { createTask, moveTask, deleteTask, statuses } from './board.mjs';
const key = 'dev-task-board:v1';
const names = {todo:'To do', doing:'In progress', done:'Done'};
const notice = document.querySelector('#notice');
let tasks = [];
try {
  const stored = JSON.parse(localStorage.getItem(key) || '[]');
  if (Array.isArray(stored)) tasks = stored.filter(t => t && typeof t.id === 'string' && typeof t.title === 'string' && statuses.includes(t.status));
} catch { notice.textContent = 'Saved tasks could not be loaded.'; }
function save(next) {
  tasks = next;
  try { localStorage.setItem(key, JSON.stringify(tasks)); notice.textContent = ''; }
  catch { notice.textContent = 'Changes are in memory only; browser storage is unavailable.'; }
  render();
}
function render() {
  const board = document.querySelector('#board');
  board.replaceChildren();
  for (const status of statuses) {
    const column = document.createElement('section');
    const heading = document.createElement('h2');
    const items = tasks.filter(t => t.status === status);
    heading.textContent = `${names[status]} · ${items.length}`;
    column.append(heading);
    for (const task of items) {
      const card = document.createElement('article');
      const title = document.createElement('p'); title.textContent = task.title;
      const select = document.createElement('select'); select.setAttribute('aria-label', `Status for ${task.title}`);
      for (const s of statuses) { const option = new Option(names[s], s); select.add(option); }
      select.value = task.status;
      select.addEventListener('change', () => save(moveTask(tasks, task.id, select.value)));
      const remove = document.createElement('button'); remove.textContent = 'Delete'; remove.className = 'secondary'; remove.setAttribute('aria-label', `Delete ${task.title}`);
      remove.addEventListener('click', () => save(deleteTask(tasks, task.id)));
      card.append(title, select, remove); column.append(card);
    }
    if (!items.length) { const empty = document.createElement('p'); empty.className = 'empty'; empty.textContent = 'No tasks yet'; column.append(empty); }
    board.append(column);
  }
}
document.querySelector('#new-task').addEventListener('submit', event => {
  event.preventDefault();
  const input = document.querySelector('#title');
  try { save(createTask(tasks, input.value, crypto.randomUUID())); input.value = ''; input.focus(); }
  catch (error) { notice.textContent = error.message; }
});
render();
