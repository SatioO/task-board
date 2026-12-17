// Pure task logic: no React and no browser APIs.

export const FILTERS = ['all', 'active', 'completed'];

// dueDate is a 'YYYY-MM-DD' string, or null when there is none.
export function addTask(tasks, title, dueDate = null) {
  const trimmed = title.trim();
  if (!trimmed) return tasks;
  return [
    ...tasks,
    { id: crypto.randomUUID(), title: trimmed, completed: false, dueDate: dueDate || null },
  ];
}

export function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  );
}

export function deleteTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

// The local date as 'YYYY-MM-DD'. toISOString() would give the UTC date instead.
export function toDateString(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

// 'YYYY-MM-DD' strings sort in date order, so they can be compared directly.
export function isOverdue(task, today) {
  return Boolean(task.dueDate) && !task.completed && task.dueDate < today;
}

export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter((task) => !task.completed);
  if (filter === 'completed') return tasks.filter((task) => task.completed);
  return tasks;
}
