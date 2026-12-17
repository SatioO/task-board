import { useEffect, useState } from 'react';
import { addTask, deleteTask, toggleTask } from './tasks.js';

const STORAGE_KEY = 'task-board.tasks';

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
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
    add: (title) => setTasks((current) => addTask(current, title)),
    toggle: (id) => setTasks((current) => toggleTask(current, id)),
    remove: (id) => setTasks((current) => deleteTask(current, id)),
  };
}
