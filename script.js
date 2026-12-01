const list = document.getElementById('taskList');
const taskContent = document.getElementById('taskContent');
const emptyMessage = document.getElementById('emptyMessage');
const createButton = document.querySelector('.create-button');
const editor = document.getElementById('editor');
const fields = editor.elements;
let editingTask = null;

function openCard(task) {
  editingTask = task;
  editor.reset();
  if (task) {
    fields.description.value = task.querySelector('.task-title').textContent;
    fields.priority.checked = !task.querySelector('.priority-icon').hidden;
  }
  editor.hidden = false;
  fields.description.focus({ preventScroll: true });
}

function closeCard() {
  const opener = editingTask ? editingTask.querySelector('.edit-button') : createButton;
  editor.hidden = true;
  editingTask = null;
  opener.focus({ preventScroll: true });
}

function updateTask(task, description, priority) {
  task.querySelector('.task-title').textContent = description;
  task.querySelector('.priority-icon').hidden = !priority;
}

function addTask(description, priority, completed = false) {
  const task = document.createElement('li');
  task.className = 'task';
  for (const element of taskContent.children) {
    task.append(element.cloneNode(true));
  }
  updateTask(task, description, priority);

  const checkbox = task.querySelector('.checkbox');
  checkbox.checked = completed;
  task.classList.toggle('completed', completed);
  checkbox.onchange = function () {
    task.classList.toggle('completed', checkbox.checked);
  };

  task.querySelector('.edit-button').onclick = function () {
    openCard(task);
  };
  task.querySelector('.delete-button').onclick = function () {
    const neighbor = task.nextElementSibling || task.previousElementSibling;
    if (editingTask === task) closeCard();
    task.remove();
    emptyMessage.hidden = list.children.length > 0;
    const button = neighbor ? neighbor.querySelector('.delete-button') : createButton;
    button.focus({ preventScroll: true });
  };

  list.append(task);
  emptyMessage.hidden = true;
}

createButton.onclick = function () {
  openCard(null);
};
document.querySelector('.cancel-button').onclick = closeCard;

editor.onsubmit = function (event) {
  event.preventDefault();
  fields.description.value = fields.description.value.trim();
  if (!fields.description.reportValidity()) return;
  const description = fields.description.value;
  if (editingTask) {
    updateTask(editingTask, description, fields.priority.checked);
  } else {
    addTask(description, fields.priority.checked);
  }
  closeCard();
};

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && !editor.hidden) closeCard();
});

const initialTasks = [
  { description: 'Задача 1',  priority: true,  completed: false },
  { description: 'Задача 2',  priority: true,  completed: true },
  { description: 'Задача 4',  priority: false, completed: false },
  { description: 'Задача 8',  priority: false, completed: true },
  { description: 'Задача 9',  priority: false, completed: true },
  { description: 'Задача 10', priority: true,  completed: false }
];
for (const task of initialTasks) {
  addTask(task.description, task.priority, task.completed);
}
