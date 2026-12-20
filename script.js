const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('.filter-btn');

let currentFilter = 'all';

function saveTasks() {
    const tasks = [];
    document.querySelectorAll('#taskList li').forEach(li => {
        const text = li.querySelector('span').textContent;
        const completed = li.classList.contains('completed');
        tasks.push({ text, completed });
    });
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

function applyFilter() {
    document.querySelectorAll('#taskList li').forEach(li => {
        const isCompleted = li.classList.contains('completed');

        if (currentFilter === 'all') {
            li.style.display = 'flex';
        } else if (currentFilter === 'completed') {
            li.style.display = isCompleted ? 'flex' : 'none';
        } else if (currentFilter === 'uncompleted') {
            li.style.display = !isCompleted ? 'flex' : 'none';
        }
    });
}

function renderTask(text, isCompleted = false) {
    const li = document.createElement('li');
    if (isCompleted) {
        li.classList.add('completed');
    }

    const leftBlock = document.createElement('div');
    leftBlock.className = 'task-content';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = isCompleted;

    const span = document.createElement('span');
    span.textContent = text;

    function toggleStatus(checked) {
        li.classList.toggle('completed', checked);
        saveTasks();
        applyFilter();
    }

    checkbox.addEventListener('change', () => toggleStatus(checkbox.checked));
    span.addEventListener('click', () => {
        checkbox.checked = !checkbox.checked;
        toggleStatus(checkbox.checked);
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';
    deleteBtn.addEventListener('click', () => {
        li.remove();
        saveTasks();
    });

    leftBlock.appendChild(checkbox);
    leftBlock.appendChild(span);
    li.appendChild(leftBlock);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    applyFilter();
}

function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    renderTask(text, false);
    saveTasks();
    taskInput.value = '';
}

function loadTasks() {
    const saved = localStorage.getItem('todoTasks');
    if (saved) {
        const tasks = JSON.parse(saved);
        tasks.forEach(task => renderTask(task.text, task.completed));
    }
}


filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        applyFilter();
    });
});

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTask();
});

loadTasks();
