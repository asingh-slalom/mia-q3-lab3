# Cloud Architecture Overview

This monorepo contains a React web application and an Express API for managing TODO tasks. The API stores task data in an in-memory SQLite database.

```mermaid
flowchart LR
    user[TODO App User]

    subgraph system[TODO Application]
        frontend[React Frontend]
        api[Express API]
        store[(In-Memory SQLite Store)]
    end

    user -->|Uses in a web browser| frontend
    frontend -->|HTTP requests and JSON responses| api
    api -->|Reads and writes task data| store
```

The frontend and API are separate npm workspaces under `packages/frontend` and `packages/backend`. Because the SQLite store runs in memory, task data is not persisted when the API process restarts. A cloud deployment that requires durable data should replace it with a managed persistent database.

## Creating a TODO

```mermaid
sequenceDiagram
    actor User
    participant Frontend as React Frontend
    participant API as Express API
    participant Store as In-Memory SQLite Store

    User->>Frontend: Enter TODO details and submit
    Frontend->>API: POST /api/tasks with JSON payload
    API->>API: Validate the task title
    API->>Store: Insert the task
    Store-->>API: Return the new task ID
    API->>Store: Retrieve the created task
    Store-->>API: Return the task
    API-->>Frontend: 201 Created with task JSON
    Frontend-->>User: Refresh the TODO list
```