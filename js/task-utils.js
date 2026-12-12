export function searchTasks(tasks, searchText) {
  const normalizedSearch = searchText.toLowerCase().trim();

  return tasks.filter((task) => {
    return task.title.toLowerCase().includes(normalizedSearch);
  });
}
