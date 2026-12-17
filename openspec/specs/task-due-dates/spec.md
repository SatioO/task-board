# task-due-dates Specification

## Purpose

Lets people give a task an optional due date when adding it, see that date on the task, and spot tasks that are late.

## Requirements

### Requirement: Optional due date when adding a task
The form for adding a task SHALL have a due date field, labelled for screen readers, that can be left empty. Any date SHALL be accepted, including one in the past. After a task is added, the title and due date fields SHALL both be empty.

#### Scenario: Add with a due date
- **WHEN** the user enters a title, chooses a due date and adds the task
- **THEN** the task is added with that due date
- **AND** the title and due date fields are empty

#### Scenario: Add without a due date
- **WHEN** the user enters a title, leaves the due date empty and adds the task
- **THEN** the task is added with no due date

#### Scenario: Blank title with a due date
- **WHEN** the user chooses a due date, leaves the title blank and tries to add the task
- **THEN** no task is added
- **AND** the chosen due date stays in the field

### Requirement: Due date shown on the task
A task with a due date SHALL show that same calendar date in the list, whatever the user's time zone and whether or not the task is completed. A task without a due date SHALL show no due date text.

#### Scenario: Task with a due date
- **WHEN** the list shows a task due on 5 January 2027
- **THEN** the task shows 5 January 2027 as its due date, in the date format of the user's locale

#### Scenario: Task without a due date
- **WHEN** the list shows a task with no due date
- **THEN** the task shows its title and no due date text

#### Scenario: Completed task with a due date
- **WHEN** the user completes a task that has a due date
- **THEN** the task still shows its due date

### Requirement: Late tasks are marked overdue
A task SHALL show the text "Overdue" when its due date is before today and it is not completed. Otherwise it SHALL NOT show that text. "Today" SHALL be the current date in the user's time zone.

#### Scenario: Due yesterday
- **WHEN** the list shows a task that was due yesterday and is not completed
- **THEN** the task shows "Overdue"

#### Scenario: Due today
- **WHEN** the list shows a task due today, at any time of day
- **THEN** the task does not show "Overdue"

#### Scenario: Due tomorrow
- **WHEN** the list shows a task due tomorrow
- **THEN** the task does not show "Overdue"

#### Scenario: No due date
- **WHEN** the list shows a task with no due date
- **THEN** the task does not show "Overdue"

#### Scenario: Complete and reopen a late task
- **WHEN** the user completes an overdue task
- **THEN** the task no longer shows "Overdue"
- **AND** if the user marks it as not completed again, it shows "Overdue"

### Requirement: Due dates are saved
The app SHALL save a task's due date in the browser along with the task, and show it on later visits.

#### Scenario: Reload
- **WHEN** the user adds a task with a due date and reloads the page
- **THEN** the task shows the same due date

### Requirement: Tasks saved before due dates existed still load
The app SHALL load tasks that were saved without a due date and treat them as having none. Their titles and completed states SHALL be unchanged.

#### Scenario: Older saved tasks
- **WHEN** the app opens with tasks saved before this change
- **THEN** every task is listed with its title and completed state
- **AND** none of them shows a due date or "Overdue"
