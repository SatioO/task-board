# Tasks

## 1. Theme state

- [x] 1.1 Add `src/useTheme.js`: initial theme from saved value, else OS preference, else light; ignore bad saved values; `toggle` saves the choice. Verified by the tests in 3.1.
- [x] 1.2 Set `data-theme` on `<html>` from the theme (in a layout effect). Verified by a test that checks the attribute.

## 2. Look and button

- [x] 2.1 Replace hard-coded colours in `src/styles.css` with CSS variables and add the `[data-theme='dark']` set. Verified by checking each text/background pair is at least 4.5:1 and by `npm run build`.
- [x] 2.2 Add `src/components/ThemeToggle.jsx` with a labelled button ("Switch to dark theme" / "Switch to light theme"), and place it in the header in `src/App.jsx`. Verified by the tests in 3.1.

## 3. Tests and checks

- [x] 3.1 In `src/App.test.jsx`, clear the theme key and stub `matchMedia` in setup, then add tests: starts light with no preference, starts dark when the OS prefers dark, toggle switches both ways, choice survives a re-render of `<App />`, saved choice beats OS, bad saved value falls back to OS, and an OS preference change while `<App />` is mounted leaves the theme alone. `npm test` passes.
- [x] 3.2 Run `npm test` and `npm run build`, then open `npm run dev` and check both themes by eye, including a completed task and a pressed filter.
