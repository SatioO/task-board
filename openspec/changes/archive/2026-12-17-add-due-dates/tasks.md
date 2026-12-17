# Tasks

## 1. Due date on a task

- [x] 1.1 In `src/tasks.js`, let `addTask` take an optional due date and store it as `dueDate` (`null` when empty). Pass it through `add` in `src/useTasks.js`. Verified by the existing tests still passing.
- [x] 1.2 In `loadTasks` in `src/useTasks.js`, default `dueDate` to `null` for saved tasks without one. Verified by a test that puts old-format tasks (one completed, one not) in local storage, then checks their titles, completed states, and that no due date or "Overdue" is shown.
- [x] 1.3 Add the labelled "Due date" field to `src/components/TaskForm.jsx`, clear it after adding, and style it in `src/styles.css` so the form wraps on narrow screens. Verified by tests: adding with a date empties both fields, and a blank title adds nothing and keeps the date.
- [x] 1.4 Show the due date in `src/components/TaskItem.jsx`, outside the checkbox label, and style it. Verified by tests: the date shows on a task that has one, is absent on a task without one, stays after completing the task, and is the same after a reload.
- [x] 1.5 Add due dates to the feature list in `README.md`. Verified by reading it against the spec.

## 2. Overdue

- [x] 2.1 Add `toDateString` and `isOverdue` to `src/tasks.js`, and show "Overdue" in `src/components/TaskItem.jsx` with its style. Verified by tests with a fixed clock: due yesterday is overdue; due today is not, at both 00:30 and 23:30 local time; due tomorrow and no due date are not; completing a late task removes the mark and reopening it brings it back.

## 3. Final checks

- [x] 3.1 Run `npm test` and `npm run build`; both pass. Run the tests again with `TZ=America/Los_Angeles` and `TZ=Asia/Kolkata` to catch dates shifting by a day.
- [x] 3.2 Open the app with `npm run dev` and check by eye, in both themes and at a narrow width: the form, a task due today, an overdue task, a completed late task and a task with no date.
