export function initTaskManager(
  document,
  promptFn = (message, defaultValue) => window.prompt(message, defaultValue),
) {
  const taskInput = document.getElementById("task-input");
  const addTaskBtn = document.getElementById("add-task-btn");
  const taskList = document.getElementById("task-list");
  const taskPriority = document.getElementById("task-priority");
  const priorityFilter = document.getElementById("priority-filter");
  const searchInput = document.getElementById("search-input");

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
      const newText = promptFn("Edit your task:", taskTitle.textContent);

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

  // Filter tasks by priority
  priorityFilter.addEventListener("change", function () {
    const selectedPriority = priorityFilter.value;
    const tasks = taskList.querySelectorAll("li");

    tasks.forEach(function (task) {
      const priorityLabel = task.querySelector(".priority");

      if (selectedPriority === "all") {
        task.style.display = "list-item";
      } else if (priorityLabel.textContent.toLowerCase() === selectedPriority) {
        task.style.display = "list-item";
      } else {
        task.style.display = "none";
      }
    });
  });

  // Search tasks
  searchInput.addEventListener("input", function () {
    const searchText = searchInput.value.toLowerCase().trim();
    const tasks = taskList.querySelectorAll("li");

    tasks.forEach(function (task) {
      const taskTitle = task.querySelector("span").textContent.toLowerCase();

      if (taskTitle.includes(searchText)) {
        task.style.display = "list-item";
      } else {
        task.style.display = "none";
      }
    });
  });
}
