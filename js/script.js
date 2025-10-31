let tasks = [];

const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const deleteAllBtn = document.getElementById("deleteAll");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);
deleteAllBtn.addEventListener("click", deleteAllTasks);

function addTask() {
  const taskText = taskInput.value.trim();
  const dueDate = dateInput.value;

  if (taskText === "" || dueDate === "") {
    alert("To-do dan tanggal wajib diisi!");
    return;
  }

  const newTask = {
    id: Date.now(),
    text: taskText,
    date: dueDate,
    done: false,
  };

  tasks.push(newTask);
  renderTasks();
  taskInput.value = "";
  dateInput.value = "";
}

function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  const filteredTasks = tasks.filter(task => {
    if (filter === "done") return task.done;
    if (filter === "pending") return !task.done;
    return true;
  });

  if (filteredTasks.length === 0) {
    taskList.innerHTML = `<tr><td colspan="4" style="text-align:center;">No task found</td></tr>`;
    return;
  }

  filteredTasks.forEach(task => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${task.text}</td>
      <td>${task.date}</td>
      <td>${task.done ? "Selesai" : "Proses"}</td>
      <td>
        <button class="action-btn" onclick="toggleStatus(${task.id})">Alihkan</button>
        <button class="delete-btn" onclick="deleteTask(${task.id})">Hapus</button>
      </td>
    `;
    taskList.appendChild(row);
  });
}

function toggleStatus(id) {
  const task = tasks.find(t => t.id === id);
  task.done = !task.done;
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}

function deleteAllTasks() {
  if (confirm("Ingin menghapus semua to-do?")) {
    tasks = [];
    renderTasks();
  }
}

// Filter buttons
document.getElementById("filterAll").onclick = () => renderTasks("all");
document.getElementById("filterPending").onclick = () => renderTasks("pending");
document.getElementById("filterDone").onclick = () => renderTasks("done");

// Render default
renderTasks();
