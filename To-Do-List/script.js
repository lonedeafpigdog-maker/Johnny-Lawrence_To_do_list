const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const stats = document.querySelector('.stats');

let tasks = JSON.parse(localStorage.getItem('cobra-tasks')) || [];

function saveTasks() {
    localStorage.setItem('cobra-tasks', JSON.stringify(tasks));
}

function render() {
    list.innerHTML = '';
    const count = tasks.length;
    stats.textContent = count + ' task' + (count === 1 ? '' : 's') + '. Flying Tornado Kick.';

    tasks.forEach((task, i) => {
        const li = document.createElement('li');
        li.classList.add('task');
        li.innerHTML = `
        <span>${task.text}</span>
        <button class="delete">×</button>
        `;
        if (task.completed) li.classList.add('completed');
        
        li.querySelector('span').onclick = () => {
            tasks[i].completed = !tasks[i].completed;
            saveTasks();
            render();
        };

        li.querySelector('.delete').onclick = (e) => {
            e.stopPropagation();
            tasks.splice(i, 1);
            saveTasks();
            render();
        };

        list.appendChild(li);
    });
}

form.onsubmit = e => {
    e.preventDefault();
    const text = input.value.trim();
    if (text) {
        tasks.push({ text, completed: false });
        input.value = '';
        saveTasks();
        render();
    }
};

render();