# Proposal

## Why

Tasks have only a title, so nothing shows when a task is needed or that it is late. An optional due date lets people see both at a glance.

## What Changes

- Add an optional due date field to the form for adding a task.
- Show the due date on each task that has one.
- Mark a task "Overdue" when its due date is before today and it is not completed. A task due today is not overdue.
- Save the due date with the task. Tasks saved before this change load as tasks with no due date.

Out of scope: editing a due date after adding, reminders, sorting (or filtering) by due date.

Assumptions to confirm in review:
- A past date can be chosen when adding a task; the task is overdue straight away.
- A completed task still shows its due date, without the "Overdue" mark.
- "Today" is the date on the user's device. If the app is left open past midnight, the marks update the next time the list changes or the page reloads, not at midnight itself.

## Capabilities

### New Capabilities
- `task-due-dates`: giving a task an optional due date when adding it, showing and saving that date, and marking late tasks as overdue.

### Modified Capabilities
<!-- None. The only existing spec is `theme`, and its requirements don't change; its contrast rule applies to the new text. -->

## Impact

- `src/tasks.js`: `addTask` accepts a due date; new overdue rule.
- `src/useTasks.js`: passes the due date on, and gives older saved tasks a default.
- `src/components/TaskForm.jsx`: the date field.
- `src/components/TaskItem.jsx`: the due date and "Overdue" mark.
- `src/styles.css`: styles for both.
- `src/App.test.jsx`: new tests.
- `README.md`: feature list.
- No new dependencies. The storage key is unchanged; saved tasks gain one field.
