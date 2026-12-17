# Design

## Context

Colours are hard-coded hex values in `src/styles.css`. There is no backend; tasks are saved by `src/useTasks.js` in local storage. See proposal.md for the why.

## Goals / Non-Goals

**Goals:**
- Small and readable aloud: one hook, one button, one set of CSS variables.

**Non-Goals:**
- Custom colours or extra themes.
- Reacting to OS theme changes while the app is open (no `change` listener on `matchMedia`).
- Putting theme state with task data.

## Decisions

- **`useTheme` hook in `src/useTheme.js`**, mirroring `useTasks`. It returns `{ theme, toggle }`. Initial value: saved `"light"`/`"dark"` from local storage key `task-board.theme`, otherwise `matchMedia('(prefers-color-scheme: dark)')`, otherwise light. Ignoring bad values and a missing `matchMedia` keeps jsdom tests and old browsers safe. Only a user toggle writes to storage, so "no choice yet" stays distinguishable from "chose the OS value".
- **Read the OS preference once**, when the hook starts, with no `change` listener. If the OS theme changes while the app is open, nothing happens until the next reload. This is also the least code.
- **Apply with a `data-theme` attribute on `<html>`**, set in an effect. CSS reads it: `:root` holds the light variables and `:root[data-theme='dark']` overrides them. Alternative, a class on `.app`, would miss the page background on `body`.
- **CSS variables for every colour** in `styles.css` (background, surface, text, muted text, border, accent, accent text, pressed filter, danger). Dark values are picked to reach 4.5:1 for text (muted text, danger and completed text are the risky ones).
- **`ThemeToggle` component** in `src/components/`, display only. Button `aria-label` is "Switch to dark theme" or "Switch to light theme", so tests find it by name.
- **Not in `tasks.js`**: that file is for task rules; theme is not one.
- **No flash on load** is accepted as a trade-off: React sets the attribute on first effect. Setting it in the initial render path via `useLayoutEffect` avoids a visible flash cheaply, so use that.

## Risks / Trade-offs

- [Contrast regresses when colours change later] → the spec states 4.5:1; check the chosen pairs once during implementation and note the ratios in the PR.
- [localStorage throws (private mode)] → wrap reads and writes in try/catch, as `loadTasks` does.
