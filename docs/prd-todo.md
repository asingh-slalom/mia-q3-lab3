# Product Requirements Document (PRD) - TODO App Due Dates, Priorities, and Filters

## 1. Overview

The TODO app currently supports basic tasks with a title and completion status. This upgrade
will help users understand what is urgent and quickly focus on tasks that need attention by
adding due dates, priorities, and date-based filters. The MVP is intentionally simple and
teachable: task data remains local, and no backend changes are required.

---

## 2. MVP Scope

- Continue to require a title for every task.
- Add an optional `dueDate` field in ISO `YYYY-MM-DD` format.
- Ignore invalid due-date values and treat them as if no due date was provided.
- Add a `priority` field with the allowed values `P1`, `P2`, and `P3`.
- Default new tasks to priority `P3` when no priority is selected.
- Display priority as a color-coded badge: red for `P1`, orange for `P2`, and gray for `P3`.
- Provide an **All** filter that shows both complete and incomplete tasks.
- Provide a **Today** filter that shows only incomplete tasks due on the current date.
- Provide an **Overdue** filter that shows only incomplete tasks with a due date before the
  current date.
- Keep task storage local to the application, with no backend or external storage changes.

---

## 3. Post-MVP Scope

- Visually highlight overdue tasks in red so they stand out in the task list.
- Sort tasks using the following precedence:
  1. Overdue tasks first.
  2. Priority from `P1` to `P3`.
  3. Due date in ascending order.
  4. Tasks without a due date last.

---

## 4. Out of Scope

- Notifications or reminders.
- Recurring tasks.
- Multi-user support.
- Keyboard navigation or other special accessibility features.
- Backend changes, server-side persistence, or external storage.