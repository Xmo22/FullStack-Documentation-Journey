# JavaScript Tasks

These browser exercises use vanilla JavaScript to build interfaces, handle user actions, and save data between visits. Each folder contains a standalone page, its source code, and notes on how it works.

| Task | What it does | Files |
| --- | --- | --- |
| [DOM Task — Product Grid](DOM%20Task/README.md) | Builds a header, a grid of 15 product cards, and a footer using the Document Object Model (DOM). | [HTML](DOM%20Task/index.html) · [JavaScript](DOM%20Task/main.js) |
| [BOM Task — To-Do List](BOM%20Task/README.md) | Lets users add and delete tasks, then restores the list from `localStorage` when the page reloads. | [HTML](BOM%20Task/index.html) · [JavaScript](BOM%20Task/main.js) |
| [To-Do List](TO-DO%20List/README.md) | Stores task objects as JSON and supports completion, individual deletion, and clearing the list. | [HTML](TO-DO%20List/index.html) · [JavaScript](TO-DO%20List/main.js) |

## Run locally

Open a task’s `index.html` with a local server such as VS Code Live Server. All three exercises run without a build step or package installation.

## What to explore

- **DOM Task** — Compare the HTML source with the browser’s Elements panel to see which elements JavaScript creates.
- **BOM Task** — Add two tasks with the same name, delete one, and refresh. Check the `Task` key in local storage to see how the saved list matches the page.
- **To-Do List** — Complete one task and reload the page. Inspect the `Tasks` key to see how the completion state is stored.
