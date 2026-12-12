import { describe, it, expect } from "vitest";

import { searchTasks } from "../js/task-utils";

describe("Task Search Test", () => {
  const tasks = [
    { title: "Learn javascript" },
    { title: "Learn Docker" },
    { title: "Learn Git" },
    { title: "Build React App" },
  ];

  it("should find tasks matching searrch text ", () => {
    const result = searchTasks(tasks, "Docker");

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Learn Docker");
  });

  it("should ignore uppercase and lowercase differences", () => {
    const result = searchTasks(tasks, "docker");

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Learn Docker");
  });
  it("should return empty array when no tasks matches", () => {
    const result = searchTasks(tasks, "Python");

    expect(result).toHaveLength(0);
  });

  it("should return all tasks when search text is empty", () => {
    const result = searchTasks(tasks, "");
    expect(result).toHaveLength(4);
  });

  it("should return empty array when search text is null", () => {
    const result = searchTasks(tasks, null);

    expect(result).toHaveLength(0);
  });

  it("should return empty array when search text is a number", () => {
    const result = searchTasks(tasks, 123);

    expect(result).toHaveLength(0);
  });
});
