const input = document.getElementById('todo-input');
const addBtn =  document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

let todos = JSON.parse(localStorage.getItem('todos')) || [];
todos.forEach(todo => addTodoToDOM(todo));

addBtn.addEventListener('click',() => {
    const task = input.value.trim();
    if(task !== '') {
        const todo = { text:task,completed:false};
        todos.push(todo);
        addTodoToDOM(todo);
        saveTodos();
        input.value='';
    }
});

function addTodoToDOM(todo) {
    const li = document.createElement('li');
    li.textContent = todo.text;

    if (todo.completed) li.classList.add("Completed");

    li.addEventListener('click', () => {
        todo.completed = !todo.completed;
        li.classList.toggle('completed');
        saveTodos();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.addEventListener('click',(e) => {
        e.stopPropagation();
        todos = todos.filter(t => t !== todo);
        li.remove();
        saveTodos();
    });

    li.appendChild(deleteBtn);
    todoList.appendChild(li);
}

function saveTodos() {
    localStorage.setItem('todos',JSON.stringify(todos));
}