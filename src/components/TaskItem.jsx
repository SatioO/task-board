import { isOverdue, toDateString } from '../tasks.js';

// Adding a time makes the browser read the date as local, not UTC.
function formatDate(dueDate) {
  return new Date(`${dueDate}T00:00`).toLocaleDateString(undefined, { dateStyle: 'medium' });
}

export default function TaskItem({ task, onToggle, onDelete }) {
  const overdue = isOverdue(task, toDateString(new Date()));

  return (
    <li className={task.completed ? 'task completed' : 'task'}>
      <div>
        <label>
          <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
          <span>{task.title}</span>
        </label>
        {task.dueDate && (
          <p className="due">
            <time dateTime={task.dueDate}>Due {formatDate(task.dueDate)}</time>
            {overdue && <strong>Overdue</strong>}
          </p>
        )}
      </div>
      <button type="button" aria-label={`Delete ${task.title}`} onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
  );
}
