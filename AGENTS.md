# Task Board

A small React app for managing tasks, used to teach the OpenSpec workflow. Keep the code simple enough to read aloud in a demo.

## Commands

```bash
npm install
npm run dev      # start the app
npm test         # run all tests once
npm run build    # production build
```

## Architecture

There is no backend: tasks live in React state and are saved to the browser's local storage.

- `src/tasks.js`: task rules as pure functions. No React or browser storage here.
- `src/useTasks.js`: holds the task list, and loads and saves it.
- `src/App.jsx`: connects the state to the components and holds the selected filter.
- `src/components/`: display and user input only.
- `src/App.test.jsx`: tests that use the app the way a person would.

## Conventions

- Plain JavaScript, function components and hooks. No TypeScript.
- Put new task rules in `src/tasks.js`, not in components.
- Never change a task in place; return a new array or object.
- Tasks saved by older versions must still load. Give any new task field a default.
- Put styles in `src/styles.css`. Give every control a label that tests and screen readers can find.
- Add or update a test for every behaviour change.
- Ask before adding a dependency.

## Spec-driven development

This project uses OpenSpec; specs live in `openspec/specs/`.

- Any change to what the app does starts as a proposal in `openspec/changes/`. Don't write app code until the user has reviewed it.
- Many features have no spec yet. When a change touches one, add a spec for how that part works today plus the change. Don't write specs for the rest of the app.
- Build only what the approved change covers. If the plan needs to change, update the change first.
- Run `npm test` and `npm run build` before calling a change finished.
- Archive a change only when the user asks.
- Typo fixes and other edits that don't change behaviour don't need a proposal.
