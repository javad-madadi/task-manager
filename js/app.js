const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");
const taskPriority = document.getElementById("task-priority");

addTaskBtn.addEventListener("click", function () {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    return;
  }

  const newTask = document.createElement("li");

  // Create task title
  const taskTitle = document.createElement("span");
  taskTitle.textContent = taskText;

  // Get selected priority
  const priorityValue = taskPriority.value;

  // Create priority label
  const priorityLabel = document.createElement("span");
  priorityLabel.textContent = priorityValue.toUpperCase();
  priorityLabel.classList.add("priority", `priority-${priorityValue}`);

  // Mark task as completed
  taskTitle.addEventListener("click", function () {
    taskTitle.classList.toggle("completed");
  });

  // Edit task
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";

  editBtn.addEventListener("click", function () {
    const newText = prompt("Edit your task:", taskTitle.textContent);

    if (newText !== null && newText.trim() !== "") {
      taskTitle.textContent = newText.trim();
    }
  });

  // Delete task
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener("click", function () {
    newTask.remove();
  });

  // Append elements to task
  newTask.appendChild(taskTitle);
  newTask.appendChild(priorityLabel);
  newTask.appendChild(editBtn);
  newTask.appendChild(deleteBtn);

  taskList.appendChild(newTask);

  taskInput.value = "";
});
