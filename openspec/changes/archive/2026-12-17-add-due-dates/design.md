# Design

## Context

A task is `{ id, title, completed }`, saved as JSON by `src/useTasks.js`. `loadTasks` returns whatever array was saved, with no per-task defaults. See proposal.md for the why and the spec for the required behaviour.

## Goals / Non-Goals

**Goals:**
- Dates that never shift by a day because of time zones.
- Small enough to read aloud: one new field, one new rule.

**Non-Goals:**
- A date library or a custom date picker.
- A timer that refreshes the list at midnight.

## Decisions

- **Store `dueDate` as a `'YYYY-MM-DD'` string, or `null` for none.** This is what a date input gives and it survives JSON unchanged. Alternative: a timestamp or ISO date-time, which adds a time and zone the user never chose.
- **Compare strings.** `isOverdue(task, today)` in `src/tasks.js` returns true when the task has a due date, is not completed, and `task.dueDate < today`. `YYYY-MM-DD` strings sort in date order. Passing `today` in keeps the rule pure.
- **Build today from local date parts.** A small `toDateString(date)` in `src/tasks.js` uses `getFullYear`, `getMonth` and `getDate`. `toISOString()` is the tempting shortcut, but it gives the UTC date, which is wrong for part of each day in most time zones.
- **`TaskItem` works out today when it renders**, with `isOverdue(task, toDateString(new Date()))`. Any list change or reload refreshes the marks. Alternative: hold today in state with a timer; more code than this app needs.
- **`addTask(tasks, title, dueDate = null)`** stores `dueDate || null`, since an empty date input gives `''`.
- **Default on load**: `loadTasks` maps each saved task to `{ dueDate: null, ...task }`, so the rest of the app always sees the field. The storage key stays the same.
- **Native `<input type="date">`** with `aria-label="Due date"`, and `max="9999-12-31"` because longer years would break string comparison. No dependency, and keyboard and locale support come free.
- **Show the date in a `<time dateTime={task.dueDate}>`** reading "Due ", then the date from `toLocaleDateString` with `dateStyle: 'medium'`. Parse it as `new Date(`${dueDate}T00:00`)`, which is local midnight; `new Date(dueDate)` is UTC and shows the previous day in the Americas.
- **Put the date and "Overdue" outside the checkbox's `<label>`**, so the checkbox keeps the task title as its name for screen readers and existing tests.
- **Colours**: the date uses `--muted` and "Overdue" uses `--danger`. Both are already used as text on `--surface` in each theme, so the `theme` spec's contrast rule holds. "Overdue" is a word, so it doesn't rely on colour.

## Risks / Trade-offs

- [Marks are out of date if the app stays open past midnight untouched] → accepted; the next change or reload fixes it.
- [Tests depend on the day or locale they run in] → fix the clock with Vitest, and check the `<time>` element's `dateTime` rather than the formatted text.
- [The form is cramped on narrow screens] → let it wrap.
- [Going back to the older version] → safe; it ignores the extra field.
