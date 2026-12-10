# To-Do List Manager

## Application Purpose

A console-based JavaScript application for managing tasks. It allows users to add, view, complete, remove, search, count, and sort tasks. Each task is stored as an object in a shared array, with additional properties for priority and due date.

The project was created to practice JavaScript fundamentals, including arrays, objects, functions, loops, conditionals, modules, and JSON.

## How to Run

With Node.js, run the following command from the project directory:

```bash
node runner.js
```

The `runner.js` file imports the application functions and demonstrates the main functionality and input validation scenarios.

Tasks are stored in memory only, so changes are lost when the application is restarted.

## Implemented Features

Each task is represented by an object containing an `id` (number), `title` (string), `completed` (boolean), `priority` (string), and `dueDate` (string). All tasks are stored in an array.

| Function | What it does |
|---|---|
| `addTask(title, priority, dueDate)` | Adds a new task with a unique ID, an incomplete status, a priority, and a due date. |
| `showTasks()` | Displays all tasks with their IDs, titles, and completion statuses. |
| `markCompleted(id)` | Marks a task as completed using its ID. |
| `removeTask(id)` | Removes a task by ID and displays a confirmation message. |
| `findTask(search_term)` | Searches task titles for a keyword without case sensitivity and displays matching tasks. |
| `countTasks()` | Returns the total number of tasks. |
| `countCompletedTasks()` | Counts and returns the number of completed tasks. |
| `sortByName()` | Sorts tasks alphabetically by title. |
| `sortByPriority()` | Sorts tasks by priority: high, medium, then low. |
| `showStatistics()` | Displays total tasks, completed tasks, open tasks, and the completion rate. |
| `exportTasks()` | Converts the tasks array into a formatted JSON string. |

## Input Validation

- Empty or whitespace-only task titles are rejected.
- An ID that does not exist produces an error message when attempting to complete or remove a task.
- Searching for a keyword with no matches displays an appropriate message.

## Demonstration

`runner.js` runs the application in two parts: a positive application flow and a set of validation rules. The screenshots below show the real console output of one run of the program.

### Positive application flow: tasks, completing, removing, counting, and searching

Tasks are added and sorted alphabetically by title, then displayed with their completion status (`[x]` for completed, `[ ]` for open). Task 3 is marked as completed, task 1 is removed, and the total and completed counts are printed. Searching for `"Loops"` and `"javascript"` returns the matching tasks, and the second search shows that matching is not case-sensitive.

[![Console output: sorted task list, marking a task completed, removing a task, task counts, and search results](screenshots/Screenshot%202026-12-10%20at%206.39.21%E2%80%AFPM.png)](screenshots/Screenshot%202026-12-10%20at%206.39.21%E2%80%AFPM.png)

### Positive application flow: statistics and export

After sorting by priority, the statistics block shows the total, completed, and open tasks and the completion rate. The tasks are then exported as a formatted JSON string.

[![Console output: task statistics and the exported JSON string](screenshots/Screenshot%202026-12-10%20at%206.39.42%E2%80%AFPM.png)](screenshots/Screenshot%202026-12-10%20at%206.39.42%E2%80%AFPM.png)

### Validation rules

Empty and whitespace-only titles are rejected. Removing or completing a task with an ID that does not exist produces an error message, and searching for a keyword with no matches displays a message instead of an empty result.

[![Console output: validation messages for empty titles, missing IDs, and a search with no results](screenshots/Screenshot%202026-12-10%20at%206.40.04%E2%80%AFPM.png)](screenshots/Screenshot%202026-12-10%20at%206.40.04%E2%80%AFPM.png)

## Challenges Encountered

- **Working with shared data across modules.** Keeping the tasks array in a separate module and importing it into different functions helped organize the application while allowing all functions to work with the same data.
- **Generating unique IDs.** IDs need to remain unique even after tasks are removed, so the next ID is based on the maximum existing ID rather than simply the array length.
- **Sorting objects in an array.** Sorting tasks by title and priority required using the `sort()` method with custom comparison functions.
- **Validating user input.** Checking task titles and IDs helped prevent invalid operations and unexpected behavior.
- **Calculating task statistics.** Using the total and completed task counts made it possible to calculate the number of open tasks and the completion rate.

## Lessons Learned

- Working with arrays of objects to store and manage structured data.
- Using `const` and `let` appropriately depending on whether a variable needs to be reassigned.
- Iterating through arrays with `for` loops.
- Using array methods such as `push()`, `splice()`, `map()`, and `sort()`.
- Writing reusable functions and separating application logic into ES modules.
- Importing and exporting functions and shared data between JavaScript files.
- Using template literals to format console output.
- Implementing sorting, searching, counting, and basic statistics.
- Converting JavaScript data to JSON using `JSON.stringify()`.