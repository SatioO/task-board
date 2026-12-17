// Pure task logic: no React and no browser APIs.

export const FILTERS = ['all', 'active', 'completed'];

export function addTask(tasks, title) {
  const trimmed = title.trim();
  if (!trimmed) return tasks;
  return [...tasks, { id: crypto.randomUUID(), title: trimmed, completed: false }];
}

export function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  );
}

export function deleteTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter((task) => !task.completed);
  if (filter === 'completed') return tasks.filter((task) => task.completed);
  return tasks;
}
