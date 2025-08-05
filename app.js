
const input = document.getElementById('taskInput');
const addButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');

// Helper: Save tasks to localStorage
function saveTasks() {
    const tasks = [];
    document.querySelectorAll('#taskList li').forEach(li => {
        const text = li.querySelector('.todo-text').textContent;
        const completed = li.querySelector('.todo-text').classList.contains('completed');
        tasks.push({ text, completed });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Helper: Load tasks from localStorage
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    tasks.forEach(task => {
        addTaskToDOM(task.text, task.completed);
    });
}

// Add task to DOM (with completed state)
function addTaskToDOM(taskText, completed = false) {
    const li = document.createElement('li');
    const label = document.createElement('label');
    label.className = 'custom-checkbox';
    label.style.display = 'flex';
    label.style.alignItems = 'center';

    const checkButton = document.createElement('input');
    checkButton.type = 'checkbox';
    if (completed) checkButton.checked = true;

    const checkmark = document.createElement('span');
    checkmark.className = 'checkmark';

    const textSpan = document.createElement('span');
    textSpan.textContent = taskText;
    textSpan.className = 'todo-text';
    textSpan.style.marginLeft = '10px';
    if (completed) textSpan.classList.add('completed');

    checkButton.addEventListener('change', function() {
        if (checkButton.checked) {
            textSpan.classList.add('completed');
        } else {
            textSpan.classList.remove('completed');
        }
        saveTasks();
    });

    label.appendChild(checkButton);
    label.appendChild(checkmark);

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => {
        li.remove();
        saveTasks();
    });

    li.appendChild(label);
    li.appendChild(textSpan);
    li.appendChild(deleteButton);
    taskList.appendChild(li);
}

// Add button event
addButton.addEventListener('click', function() {
    const taskText = input.value.trim();
    if (taskText === '') {
        alert('Please enter a task.');
        return;
    }
    addTaskToDOM(taskText, false);
    saveTasks();
    input.value = '';
});

// Load tasks on page load
window.addEventListener('DOMContentLoaded', loadTasks);



