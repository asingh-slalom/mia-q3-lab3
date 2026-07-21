# TODO App Epics and Stories

Based on the requirements in `docs/prd-todo.md` and structured according to `docs/templates/epic-and-stories-template.md`.

## MVP Requirements

- Epic: Task Details
  - Story: Require a title for every task
  - Story: Add an optional due date to tasks
  - Story: Ignore invalid due dates
  - Story: Add priority options to tasks
  - Story: Default new tasks to P3 priority
- Epic: Priority Display
  - Story: Display color-coded priority badges
- Epic: Task Filters
  - Story: Show all tasks with the All filter
  - Story: Show incomplete tasks due today with the Today filter
  - Story: Show incomplete past-due tasks with the Overdue filter
- Epic: Local Task Storage
  - Story: Keep task data in local application storage

## Post-MVP Requirements

- Epic: Overdue Task Visibility
  - Story: Highlight overdue tasks in red
- Epic: Task Sorting
  - Story: Sort overdue tasks first
  - Story: Sort tasks by priority
  - Story: Sort tasks by ascending due date
  - Story: Place tasks without due dates last
