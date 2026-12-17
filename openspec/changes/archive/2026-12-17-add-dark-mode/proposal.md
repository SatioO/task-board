# Proposal

## Why

The app only has a light look. People who use a dark operating system theme, or work at night, get a bright page with no way to change it.

## What Changes

- Add a button in the header that switches between light and dark.
- On first visit, use the operating system's light/dark setting.
- Save the user's choice in local storage and use it after a reload.
- Move the colours into CSS variables so text and controls stay readable in both themes.
- Read the OS setting once, when the app loads. If the OS theme changes while the app is open, do nothing until the next reload.

Out of scope: custom colours, more than two themes, following operating system theme changes while the app is open.

## Capabilities

### New Capabilities
- `theme`: choosing, saving and applying the light or dark look of the app.

### Modified Capabilities
<!-- None. No existing spec covers this; openspec/specs/ is empty. -->

## Impact

- `src/useTheme.js` (new): holds the theme, loads and saves it.
- `src/App.jsx`: uses the hook and puts the toggle button in the header.
- `src/components/ThemeToggle.jsx` (new): the button.
- `src/styles.css`: colours become variables, with a dark set.
- `src/App.test.jsx`: new tests.
- No new dependencies. Task data and its storage are untouched.
