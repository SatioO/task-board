# theme Specification

## Purpose
Lets people view the app in a light or dark theme, starting from their operating system's setting and remembering their choice.

## Requirements

### Requirement: Theme toggle in the header
The app SHALL show a button in the header, labelled for screen readers, that switches the theme between light and dark. The label SHALL say which theme it switches to.

#### Scenario: Switch from light to dark
- **WHEN** the app is in the light theme and the user presses the button
- **THEN** the app shows the dark theme and the button offers to switch to light

#### Scenario: Switch back
- **WHEN** the app is in the dark theme and the user presses the button
- **THEN** the app shows the light theme

### Requirement: Initial theme follows the operating system
When the user has not made a choice yet, the app SHALL start in the theme the operating system prefers. If the preference is unavailable, the app SHALL start in light.

#### Scenario: OS prefers dark
- **WHEN** the app opens with no saved choice and the OS prefers dark
- **THEN** the app shows the dark theme

#### Scenario: OS prefers light
- **WHEN** the app opens with no saved choice and the OS prefers light
- **THEN** the app shows the light theme

### Requirement: OS changes while the app is open are ignored
The app SHALL NOT change its theme when the operating system's preference changes while the app is open, whether or not the user has made a choice. A new OS setting SHALL take effect only on the next reload, and only if the user has no saved choice.

#### Scenario: OS changes with no saved choice
- **WHEN** the app is open in the light theme with no saved choice and the OS switches to dark
- **THEN** the app stays in the light theme
- **AND** after a reload the app shows the dark theme

#### Scenario: OS changes after the user chose
- **WHEN** the user has chosen a theme and the OS preference then changes while the app is open
- **THEN** the app keeps the theme the user chose

### Requirement: Choice is remembered
The app SHALL save the user's choice in the browser and use it on later visits, even if it differs from the OS setting. An unreadable or unknown saved value SHALL be ignored, as if nothing was saved.

#### Scenario: Reload after choosing
- **WHEN** the user switches to dark and reloads the page
- **THEN** the app shows the dark theme

#### Scenario: Saved choice beats OS
- **WHEN** the user saved light and the OS prefers dark
- **THEN** the app shows the light theme

#### Scenario: Bad saved value
- **WHEN** the saved value is not "light" or "dark"
- **THEN** the app starts from the OS setting

### Requirement: Readable in both themes
In both themes, text SHALL have a contrast ratio of at least 4.5:1 against its background, including task titles, completed tasks, the remaining count, buttons, inputs and the filter buttons in their pressed state.

#### Scenario: Dark theme text
- **WHEN** the dark theme is shown
- **THEN** all text meets the 4.5:1 contrast ratio against the background behind it

#### Scenario: Light theme text
- **WHEN** the light theme is shown
- **THEN** all text meets the 4.5:1 contrast ratio against the background behind it
