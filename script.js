const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const filterButtons = document.querySelectorAll("[data-filter]");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

let currentFilter = "all";

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
    todoList.innerHTML = "";

    const filteredTodos = todos.filter(todo => {
        if (currentFilter === "active") {
            return !todo.completed;
        }

        if (currentFilter === "completed") {
            return todo.completed;
        }

        return true;
    });

    filteredTodos.forEach(todo => {

        const li = document.createElement("li");
        li.className = "todo-item";

        if (todo.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <input
                type="checkbox"
                class="complete-checkbox"
                data-id="${todo.id}"
                ${todo.completed ? "checked" : ""}
                aria-label="Mark task as completed"
            >

            <span class="todo-text">${todo.text}</span>

            <button
                type="button"
                class="edit-btn"
                data-action="edit"
                data-id="${todo.id}">
                Edit
            </button>

            <button
                type="button"
                class="delete-btn"
                data-action="delete"
                data-id="${todo.id}">
                Delete
            </button>
        `;

        todoList.appendChild(li);
    });
}

todoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const text = todoInput.value.trim();

    if (text === "") {
        return;
    }

    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(newTodo);

    saveTodos();
    renderTodos();

    todoInput.value = "";
    todoInput.focus();
});

todoList.addEventListener("click", function (event) {

    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "delete") {
        todos = todos.filter(todo => todo.id !== id);

        saveTodos();
        renderTodos();
    }

    if (action === "edit") {

        const todo = todos.find(todo => todo.id === id);

        if (!todo) {
            return;
        }

        const updatedText = prompt("Edit your task:", todo.text);

        if (updatedText !== null && updatedText.trim() !== "") {
            todo.text = updatedText.trim();

            saveTodos();
            renderTodos();
        }
    }
});

todoList.addEventListener("change", function (event) {

    if (!event.target.classList.contains("complete-checkbox")) {
        return;
    }

    const id = Number(event.target.dataset.id);

    const todo = todos.find(todo => todo.id === id);

    if (todo) {
        todo.completed = event.target.checked;

        saveTodos();
        renderTodos();
    }
});

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        currentFilter = button.dataset.filter;

        renderTodos();
    });
});

renderTodos();