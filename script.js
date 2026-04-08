const activities = [
  { id: 1, name: "HTML Task", completed: false },
  { id: 2, name: "CSS Task", completed: false },
  { id: 3, name: "JavaScript Task", completed: false }
];

function displayTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  activities.forEach(task => {
    const div = document.createElement("div");
    div.className = "task";

    if (task.completed) {
      div.classList.add("completed");
    }

    div.innerHTML = `
      <p>${task.name}</p>
      <p>Status: ${task.completed ? "Completed" : "Pending"}</p>
      <button onclick="completeTask(${task.id})">Mark as Completed</button>
    `;

    taskList.appendChild(div);
  });

  updateProgress();
}

function completeTask(id) {
  activities.forEach(task => {
    if (task.id === id) {
      task.completed = true;
    }
  });

  displayTasks();
}

function updateProgress() {
  const completed = activities.filter(t => t.completed).length;
  const total = activities.length;

  document.getElementById("progress").innerText =
    `Progress: ${completed}/${total}`;
}

displayTasks();