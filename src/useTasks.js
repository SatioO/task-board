import { useEffect, useState } from 'react';
import { addTask, deleteTask, toggleTask } from './tasks.js';

const STORAGE_KEY = 'task-board.tasks';

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return [];
    // Tasks saved by older versions have no due date.
    return saved.map((task) => ({ dueDate: null, ...task }));
  } catch {
    return [];
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  return {
    tasks,
    add: (title, dueDate) => setTasks((current) => addTask(current, title, dueDate)),
    toggle: (id) => setTasks((current) => toggleTask(current, id)),
    remove: (id) => setTasks((current) => deleteTask(current, id)),
  };
}
