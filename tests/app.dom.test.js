import { describe, it, expect, beforeEach, vi } from "vitest";
import { fireEvent, getByText } from "@testing-library/dom";
import { initTaskManager } from "../js/app.js";

import fs from "node:fs";
import path from "node:path";

const html = fs.readFileSync(path.resolve(process.cwd(), "index.html"), "utf8");

let promptMock;

describe("Task Manager DOM Tests", () => {
  beforeEach(() => {
    document.body.innerHTML = html;

    promptMock = vi.fn();

    initTaskManager(document, promptMock);
  });

  it("should add a new task", () => {
    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-task-btn");
    const taskList = document.getElementById("task-list");

    taskInput.value = "Learn DOM Testing";

    fireEvent.click(addTaskBtn);

    expect(getByText(taskList, "Learn DOM Testing")).toBeTruthy();
  });

  it("should not add an empty task", () => {
    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-task-btn");
    const taskList = document.getElementById("task-list");

    const initialTaskCount = taskList.children.length;

    taskInput.value = "   ";

    fireEvent.click(addTaskBtn);

    expect(taskList.children.length).toBe(initialTaskCount);
  });

  it("should mark a task as completed when clicked", () => {
    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-task-btn");

    taskInput.value = "Complete this task";

    fireEvent.click(addTaskBtn);

    const taskTitle = getByText(
      document.getElementById("task-list"),
      "Complete this task",
    );

    fireEvent.click(taskTitle);

    expect(taskTitle.classList.contains("completed")).toBe(true);
  });

  it("should delete a task when delete button is clicked", () => {
    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-task-btn");
    const taskList = document.getElementById("task-list");

    taskInput.value = "Task to delete";

    fireEvent.click(addTaskBtn);

    const taskTitle = getByText(taskList, "Task to delete");
    const taskItem = taskTitle.parentElement;
    const deleteBtn = getByText(taskItem, "Delete");

    fireEvent.click(deleteBtn);

    expect(taskList.contains(taskItem)).toBe(false);
  });

  it("should edit a task when edit button is clicked", () => {
    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-task-btn");
    const taskList = document.getElementById("task-list");

    taskInput.value = "Old task";

    fireEvent.click(addTaskBtn);

    const taskTitle = getByText(taskList, "Old task");
    const taskItem = taskTitle.parentElement;
    const editBtn = getByText(taskItem, "Edit");

    promptMock.mockReturnValue("Updated task");

    fireEvent.click(editBtn);

    expect(getByText(taskList, "Updated task")).toBeTruthy();
  });
  it("should not edit a task when prompt is cancelled", () => {
    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-task-btn");
    const taskList = document.getElementById("task-list");

    taskInput.value = "Original task";
    fireEvent.click(addTaskBtn);

    const taskTitle = getByText(taskList, "Original task");
    const editBtn = getByText(taskTitle.parentElement, "Edit");

    promptMock.mockReturnValue(null);
    fireEvent.click(editBtn);

    expect(getByText(taskList, "Original task")).toBeTruthy();
  });

  it("should filter tasks based on search text", () => {
    const taskList = document.getElementById("task-list");
    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-task-btn");
    const searchInput = document.getElementById("search-input");

    taskList.innerHTML = "";

    taskInput.value = "Learn JavaScript";
    fireEvent.click(addTaskBtn);

    taskInput.value = "Practice Docker";
    fireEvent.click(addTaskBtn);

    fireEvent.input(searchInput, {
      target: { value: "JavaScript" },
    });

    const tasks = taskList.querySelectorAll("li");

    expect(tasks[0].style.display).toBe("list-item");
    expect(tasks[1].style.display).toBe("none");
  });

  it("should filter tasks based on priority", () => {
    const taskList = document.getElementById("task-list");
    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-task-btn");
    const taskPriority = document.getElementById("task-priority");
    const priorityFilter = document.getElementById("priority-filter");

    taskList.innerHTML = "";

    taskPriority.value = "high";
    taskInput.value = "High priority task";
    fireEvent.click(addTaskBtn);

    taskPriority.value = "low";
    taskInput.value = "Low priority task";
    fireEvent.click(addTaskBtn);

    fireEvent.change(priorityFilter, {
      target: { value: "high" },
    });

    const tasks = taskList.querySelectorAll("li");

    expect(tasks[0].style.display).toBe("list-item");
    expect(tasks[1].style.display).toBe("none");
  });
  it("should show all tasks when priority filter is set to all", () => {
    const taskList = document.getElementById("task-list");
    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-task-btn");
    const taskPriority = document.getElementById("task-priority");
    const priorityFilter = document.getElementById("priority-filter");

    taskList.innerHTML = "";

    taskPriority.value = "high";
    taskInput.value = "High task";
    fireEvent.click(addTaskBtn);

    taskPriority.value = "low";
    taskInput.value = "Low task";
    fireEvent.click(addTaskBtn);

    priorityFilter.value = "all";
    fireEvent.change(priorityFilter);

    const tasks = taskList.querySelectorAll("li");

    expect(tasks[0].style.display).toBe("list-item");
    expect(tasks[1].style.display).toBe("list-item");
  });
  it("should use window.prompt when no prompt function is provided", () => {
    const promptSpy = vi
      .spyOn(window, "prompt")
      .mockReturnValue("Updated task");

    const freshDocument = document.implementation.createHTMLDocument();
    const container = document.createElement("div");
    container.innerHTML = html;
    document.body.replaceChildren(...container.children);

    initTaskManager(document);

    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-task-btn");
    const taskList = document.getElementById("task-list");

    taskInput.value = "Old task";
    fireEvent.click(addTaskBtn);

    const taskTitle = getByText(taskList, "Old task");
    const editBtn = getByText(taskTitle.parentElement, "Edit");

    fireEvent.click(editBtn);

    expect(promptSpy).toHaveBeenCalledWith("Edit your task:", "Old task");
    expect(getByText(taskList, "Updated task")).toBeTruthy();

    promptSpy.mockRestore();
  });
});
