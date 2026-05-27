const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const API_URL = "https://task-manager-backend-5naq.onrender.com/tasks";

async function fetchTasks() {

  const response = await fetch(API_URL);

  const tasks = await response.json();

  taskList.innerHTML = "";

  tasks.forEach(task => {

    const li = document.createElement("li");

    li.classList.add("task");

li.innerHTML = `
  <div class="task-content">
    <span onclick="toggleComplete(this.parentElement.parentElement)">
  ${task.text}
</span>
  </div>

  <div class="task-buttons">

    <button class="edit-btn"
      onclick="editTask(${task.id}, '${task.text}')">
      Edit
    </button>

    <button class="delete-btn"
      onclick="deleteTask(${task.id})">
      Delete
    </button>

  </div>
`;
    taskList.appendChild(li);

  });

}

async function addTask() {

  const taskText = taskInput.value.trim();

  if(taskText === ""){
    alert("Please enter a task");
    return;
  }

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: taskText,
    }),
  });

  taskInput.value = "";

  fetchTasks();

}

async function deleteTask(id) {

  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  fetchTasks();

}

async function editTask(id, oldText) {

  const newText = prompt("Edit Task", oldText);

  if(!newText) return;

  await fetch(`${API_URL}/${id}`, {
    method: "PUT",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      text: newText,
    }),
  });

  fetchTasks();

}

function toggleComplete(taskElement){

  taskElement.classList.toggle("completed");

}

addTaskBtn.addEventListener("click", addTask);

fetchTasks();

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

});