const input     = document.getElementById('task-input');
const addBtn    = document.getElementById('add-btn');
const taskList  = document.getElementById('task-list');
const counter   = document.getElementById('counter');
const filterBar = document.getElementById('filter-bar');

let tasks         = loadTasks();
let currentFilter = 'all';

const FILTER_ACTIVE   = 'text-sm px-3 py-1 rounded-full bg-blue-500 text-white font-medium transition-colors';
const FILTER_INACTIVE = 'text-sm px-3 py-1 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors';

function loadTasks() {
  const saved = localStorage.getItem('tasks');
  return saved ? JSON.parse(saved) : [];
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function getFilteredTasks() {
  if (currentFilter === 'pending')   return tasks.filter(function (t) { return !t.done; });
  if (currentFilter === 'completed') return tasks.filter(function (t) { return t.done; });
  return tasks;
}

function updateCounter() {
  const done  = tasks.filter(function (t) { return t.done; }).length;
  const total = tasks.length;
  counter.textContent = total === 0 ? '' : done + ' de ' + total + ' concluída' + (total > 1 ? 's' : '');
}

function updateFilterButtons() {
  const buttons = filterBar.querySelectorAll('.filter-btn');
  buttons.forEach(function (btn) {
    const isActive = btn.dataset.filter === currentFilter;
    btn.className = isActive ? FILTER_ACTIVE : FILTER_INACTIVE;
  });
}

function renderTasks() {
  taskList.innerHTML = '';

  const filtered = getFilteredTasks();

  filtered.forEach(function (task) {
    const realIndex = tasks.indexOf(task);
    const li = createTaskElement(task, realIndex);
    taskList.appendChild(li);
  });

  updateCounter();
  updateFilterButtons();
}

function addTask() {
  const text = input.value.trim();
  if (text === '') return;

  tasks.push({ text: text, done: false });
  saveTasks();
  renderTasks();

  input.value = '';
  input.focus();
}

function createTaskElement(task, index) {
  const li = document.createElement('li');
  li.className = 'flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.done;
  checkbox.className = 'w-4 h-4 accent-blue-500';

  const span = document.createElement('span');
  span.textContent = task.text;
  span.className = 'text-sm flex-1 ' + (task.done ? 'line-through text-gray-400' : 'text-gray-700');

  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remover';
  removeBtn.className = 'text-gray-400 hover:text-red-500 text-xs transition-colors';

  checkbox.addEventListener('change', function () {
    tasks[index].done = checkbox.checked;
    saveTasks();
    renderTasks();
  });

  removeBtn.addEventListener('click', function () {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(removeBtn);

  return li;
}

filterBar.addEventListener('click', function (event) {
  const btn = event.target.closest('.filter-btn');
  if (!btn) return;
  currentFilter = btn.dataset.filter;
  renderTasks();
});

addBtn.addEventListener('click', addTask);

input.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') addTask();
});

renderTasks();
