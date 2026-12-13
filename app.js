const form = document.getElementById('form');
const input = document.getElementById('input');
const taskList = document.getElementById('task-list');
const template = document.getElementById('template').content;
const fragment = document.createDocumentFragment();

let tasks = {};

document.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('tasks')) {
    tasks = JSON.parse(localStorage.getItem('tasks'));
  }
  printTasks();
});

taskList.addEventListener('click', (e) => {
  btnAction(e);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  setTask(e);
});

const setTask = (e) => {
  if (input.value.trim() === '') {
    alert('Por favor, escribe una tarea antes de agregarla.');
    return;
  }

  const task = {
    id: Date.now(),
    text: input.value.trim(),
    state: false
  };

  tasks[task.id] = task;

  form.reset();
  input.focus();
  printTasks();
};

const printTasks = () => {
  localStorage.setItem('tasks', JSON.stringify(tasks));

  if (Object.values(tasks).length === 0) {
    taskList.innerHTML = `
      <div class="alert">
        Sin tareas pendientes
      </div>
    `;
    return;
  }

  taskList.innerHTML = '';

  Object.values(tasks).forEach((task) => {
    const clone = template.cloneNode(true);
    const card = clone.querySelector('.task-main');
    const textEl = clone.querySelector('p');
    const checkIcon = clone.querySelector('.task-check-icon');
    const undoIcon = clone.querySelector('.task-undo-icon');
    const deleteIcon = clone.querySelector('.task-trash-icon');

    textEl.textContent = task.text;

    if (task.state) {
      card.classList.replace('yellow', 'green');
      textEl.classList.add('line-through');
      checkIcon.classList.replace('block', 'none');
      undoIcon.classList.replace('none', 'block');
    } else {
      card.classList.replace('green', 'yellow');
      textEl.classList.remove('line-through');
      checkIcon.classList.replace('none', 'block');
      undoIcon.classList.replace('block', 'none');
    }

    checkIcon.dataset.id = task.id;
    undoIcon.dataset.id = task.id;
    deleteIcon.dataset.id = task.id;

    fragment.appendChild(clone);
  });

  taskList.appendChild(fragment);
};

const btnAction = (e) => {
  if (e.target.classList.contains('task-check-icon')) {
    tasks[e.target.dataset.id].state = true;
    printTasks();
  }

  if (e.target.classList.contains('task-undo-icon')) {
    tasks[e.target.dataset.id].state = false;
    printTasks();
  }

  if (e.target.classList.contains('task-trash-icon')) {
    delete tasks[e.target.dataset.id];
    printTasks();
  }

  e.stopPropagation();
};
