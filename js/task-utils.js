export function searchTasks(tasks, searchText) {
  if (typeof searchText !== "string") {
    return [];
  }

  const normalizedSearch = searchText.toLowerCase().trim();

  return tasks.filter((task) => {
    return task.title.toLowerCase().includes(normalizedSearch);
  });
}
