const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const listenerCount = document.getElementById("listener-count");

// Add new tasks dynamically
todoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const taskText = todoInput.value.trim();

    if (taskText === "") {
        return;
    }

    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = taskText;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";

    li.append(checkbox, span, deleteButton);
    todoList.appendChild(li);

    todoInput.value = "";
});


// Event delegation: One listener on the ul
let totalListeners = 0;
todoList.addEventListener("click", function (event) {

    // Checkbox click
    const checkbox = event.target.closest('input[type="checkbox"]');
    if (checkbox && todoList.contains(checkbox)) {
        const task = checkbox.closest("li");
        task.style.textDecoration = checkbox.checked ? "line-through" : "none";
        return;
    }

    // Delete button click
    const deleteButton = event.target.closest(".delete-btn");
    if (deleteButton && todoList.contains(deleteButton)) {
        deleteButton.closest("li").remove();
        return;
    }

    // Task text click
    const taskText = event.target.closest(".task-text");
    if (taskText && todoList.contains(taskText)) {
        taskText.contentEditable = "true";
        taskText.focus();
    }
});

// Count the delegated listeners on the ul
totalListeners++;
listenerCount.textContent = totalListeners;
