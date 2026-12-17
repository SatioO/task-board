import { useState } from 'react';
import FilterBar from './components/FilterBar.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import { filterTasks } from './tasks.js';
import { useTasks } from './useTasks.js';

export default function App() {
  const { tasks, add, toggle, remove } = useTasks();
  const [filter, setFilter] = useState('all');
  const remaining = filterTasks(tasks, 'active').length;

  return (
    <main className="app">
      <header>
        <h1>Task Board</h1>
        <p>
          {remaining} {remaining === 1 ? 'task' : 'tasks'} left
        </p>
      </header>
      <TaskForm onAdd={add} />
      <FilterBar value={filter} onChange={setFilter} />
      <TaskList tasks={filterTasks(tasks, filter)} onToggle={toggle} onDelete={remove} />
    </main>
  );
}
