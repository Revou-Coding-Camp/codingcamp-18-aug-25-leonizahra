const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const todoList = document.getElementById("todo-list");
const deleteAllBtn = document.getElementById("delete-all-btn");

let todos = [];

// Render Function
function renderTodos() {
  todoList.innerHTML = "";

  if (todos.length === 0) {
    todoList.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
    return;
  }

  todos.forEach((todo, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${todo.text}</td>
      <td>${todo.date}</td>
      <td>${todo.done ? "✅ Done" : "⏳ Pending"}</td>
      <td>
        <button class="action-btn done-btn" onclick="toggleDone(${index})">Done</button>
        <button class="action-btn delete-btn" onclick="deleteTodo(${index})">Delete</button>
      </td>
    `;

    todoList.appendChild(row);
  });
}

// Add To-Do
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (todoInput.value.trim() === "" || dateInput.value === "") {
    alert("Please fill in all fields!");
    return;
  }

  todos.push({
    text: todoInput.value,
    date: dateInput.value,
    done: false,
  });

  todoInput.value = "";
  dateInput.value = "";

  renderTodos();
});

// Delete One
function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

// Mark as Done
function toggleDone(index) {
  todos[index].done = !todos[index].done;
  renderTodos();
}

// Delete All
deleteAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure to delete all tasks?")) {
    todos = [];
    renderTodos();
  }
});

// First Render
renderTodos();
