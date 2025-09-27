const $ = sel => document.querySelector(sel);
const form = $('#task-form');
const input = $('#task-input');
const list = $('#task-list');

function render(tasks){
  list.innerHTML = '';
  (tasks || []).forEach((t, i) => {
    const li = document.createElement('li');
    li.textContent = t;
    li.title = 'Click to remove';
    li.addEventListener('click', () => removeTask(i));
    list.appendChild(li);
  });
}

function getTasks(cb){
  chrome.storage.local.get(['tasks'], res => cb(res.tasks || []));
}

function saveTasks(tasks, cb){
  chrome.storage.local.set({tasks}, () => cb && cb());
}

function addTask(text){
  const t = text.trim();
  if(!t) return;
  getTasks(tasks => {
    tasks.push(t);
    saveTasks(tasks, () => render(tasks));
  });
}

function removeTask(index){
  getTasks(tasks => {
    tasks.splice(index,1);
    saveTasks(tasks, () => render(tasks));
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  addTask(input.value);
  input.value = '';
  input.focus();
});

document.addEventListener('DOMContentLoaded', () => {
  getTasks(render);
  input.focus();
});
