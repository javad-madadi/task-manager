const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

addTaskBtn.addEventListener("click", function () {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    return;
  }

  const newTask = document.createElement("li");

  const taskTitle = document.createElement("span");
  taskTitle.textContent = taskText;

  // Mark task as completed
  taskTitle.addEventListener("click", function () {
    taskTitle.classList.toggle("completed");
  });

  // Delete task
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener("click", function () {
    newTask.remove();
  });

  newTask.appendChild(taskTitle);
  newTask.appendChild(deleteBtn);

  taskList.appendChild(newTask);

  taskInput.value = "";
});

//TODO : add task priority feature
