# OpenSpec demo guide

Practise features 1 to 3 in `task-board`. Keep `task-board-demo` untouched and build feature 4 there in front of the team.

| # | Feature | Type | When |
|---|---|---|---|
| 1 | Dark mode | New | Practice |
| 2 | Due dates | New | Practice |
| 3 | Search and counts in the filter bar | **Change to an existing feature** | Practice |
| 4 | Task priority | New | Live demo |

To show a spec being modified as well, do feature 3 and its short follow-up in the demo.

## The idea in 30 seconds

- `openspec/specs/` says what the app does **today**.
- `openspec/changes/<name>/` says what we **want to change**, agreed before any code is written.
- Archiving a finished change merges it into the specs, so they stay true.
- **An existing project starts with no specs, and that's fine.** Don't document the whole app first. Each change adds specs for the part it touches.

**Propose → review → apply → check → archive**

## Set up (once per folder)

`task-board` has steps 1 and 2 done, so start at step 3 there. `task-board-demo` needs every step.

1. Go to the folder and give it its own git history, so diffs are clean.

   ```bash
   cd ~/Desktop/projects/task-board-demo
   git init && git add . && git commit -m "Starting point"
   ```

2. Add OpenSpec. Run this inside the project folder (`task-board` or `task-board-demo`).

   ```bash
   openspec init --tools claude
   ```

3. Run `openspec list --specs`. It says "No specs found", just like any existing project on day one.

4. Commit, so you can come back to this point.

   ```bash
   git add . && git commit -m "Add OpenSpec"
   ```

5. Start the app in one terminal with `npm run dev`. Open a **new** Claude Code session in the folder, so it picks up the `/openspec-…` commands.

## The loop (same for every feature)

| Step | You do | Show the team |
|---|---|---|
| 1. Propose | Paste the feature's prompt from below | Four things appear: `proposal.md`, `specs/`, `design.md`, `tasks.md` |
| 2. Review | Read the spec changes, then run `openspec validate <name> --strict` | **No app code has changed yet.** This is the cheap moment to disagree |
| 3. Adjust (optional) | `/openspec-update-change <name>` and say what to change | The plan changes, not the code |
| 4. Apply | `/openspec-apply-change <name>` | Tasks get ticked off in `tasks.md` |
| 5. Check | `npm test`, then try it in the browser | Each scenario in the spec is something you can try |
| 6. Archive | `/openspec-archive-change <name>` (if it asks about syncing specs, say yes) | `openspec/specs/` now describes the new behaviour |
| 7. Commit | `git add . && git commit -m "<feature>"` | Code and spec land together |

Useful at any time: `openspec list` (open changes), `openspec list --specs` (current specs), `openspec show <name> --diff` (what a change does to the specs).

## Feature 1: Dark mode (new)

The easiest one. Use it to learn the loop.

```text
/openspec-propose add-dark-mode
Add a button in the header that switches between light and dark.
- Start with the operating system's setting
- Remember the user's choice after a reload
- Text must stay readable in both themes
Put this in a new capability called "theme". Out of scope: custom colours.
```

**Check:** switch to dark, reload, and it is still dark.

## Feature 2: Due dates (new)

```text
/openspec-propose add-due-dates
Let the user give a task an optional due date when adding it.
- Show the due date on the task
- Mark a task "Overdue" if its due date is before today and it is not completed
- A task due today is not overdue
- Tasks saved before this change have no due date and must still load
Put this in a new capability called "task-due-dates". Out of scope: editing a due date, reminders, sorting.
```

**Check:** add a task due yesterday and it says "Overdue". Complete it and the label goes away.

## Feature 3: Search and counts (changes an existing feature)

```text
/openspec-propose improve-task-filtering
Extend the existing filter bar (All, Active, Completed).
- Each button also shows how many tasks it has, e.g. "Active (2)"
- Add a search box that matches task titles, ignoring upper and lower case
- Search and the status filter work together
- The counts ignore the search text
Filtering has no spec yet. Create a capability called "task-filtering" that covers how the filter works today as well as these additions.
Out of scope: saving the search after a reload.
```

**Point out:** the feature is old but its spec is new, so everything is under `ADDED`, including how the filter already worked. Check that part carefully in the review, because Claude worked it out from the code.

**Check:** choose "Active", type part of a title, and only active matches are shown.

### Follow-up: change it again

Do this after archiving feature 3. The feature now has a spec, so the team sees a real before and after.

```text
/openspec-propose remember-task-filter
Modify the existing status filter requirement in "task-filtering" (don't add a new one): the selected filter is remembered after a reload.
Keep all its existing scenarios. Out of scope: remembering the search text.
```

**Point out:** this time the requirement should be under `MODIFIED`. Show it with `openspec show remember-task-filter --diff`.

**Check:** choose "Completed", reload, and it is still selected.

## Feature 4: Task priority (save for the live demo)

```text
/openspec-propose add-task-priority
Let the user choose a priority when adding a task: low, medium or high.
- Medium is the default
- Show the priority as a label on each task
- Tasks saved before this change count as medium
Put this in a new capability called "task-priority". Don't write specs for parts of the app this doesn't change.
Out of scope: changing the priority later, sorting or filtering by priority.
```

**A good review moment:** ask the team what is missing, then use their answer:

```text
/openspec-update-change add-task-priority
Also show high-priority tasks at the top of the list.
```

**Check:** add a high-priority task and look for its label. If you made the update, it should also be at the top.

## If something goes wrong

| Problem | Fix |
|---|---|
| `/openspec-…` commands are missing | Start a new Claude Code session in the project folder |
| "target spec does not exist" when archiving | The feature has no spec yet. Ask: "Use ADDED instead of MODIFIED, and cover how it works today" |
| A spec's Purpose says "TBD" after archiving | Ask: "Write a one-sentence Purpose for this spec" |
| "omits scenario(s) the current spec still has" | Ask: "Copy the missing scenarios into the MODIFIED requirement" |
| The plan isn't what you wanted | `/openspec-update-change <name>`, before you apply |
| You want to start the feature again | Commit anything you want to keep, then ask Claude to put the folder back to the last commit |

## Just before the demo

- [ ] `task-board-demo` has had set-up steps 1 to 5 (or do step 2 live)
- [ ] `npm test` passes there
- [ ] The browser is on the demo copy's address, not the practice one
- [ ] The practice copy is open as a backup, with feature 3 archived
- [ ] Feature 4's prompt is ready to paste
