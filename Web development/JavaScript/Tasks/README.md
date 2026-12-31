# JavaScript Tasks

These browser exercises use vanilla JavaScript to build interfaces, handle user actions, and save data between visits. Each folder contains a standalone page, its source code, and notes on how it works.

| Task | What it does | Files |
| --- | --- | --- |
| [DOM Task — Product Grid](DOM%20Task/README.md) | Builds a header, a grid of 15 product cards, and a footer using the Document Object Model (DOM). | [HTML](DOM%20Task/index.html) · [JavaScript](DOM%20Task/main.js) |
| [BOM Task — To-Do List](BOM%20Task/README.md) | Lets users add and delete tasks, then restores the list from `localStorage` when the page reloads. | [HTML](BOM%20Task/index.html) · [JavaScript](BOM%20Task/main.js) |
| [To-Do List](TO-DO%20List/README.md) | Stores task objects as JSON and supports completion, individual deletion, and clearing the list. | [HTML](TO-DO%20List/index.html) · [JavaScript](TO-DO%20List/main.js) |
| [Countdown Timer](Countdown%20Timer/README.md) | Displays the time remaining until a fixed local date and stops at zero. | [HTML](Countdown%20Timer/index.html) · [JavaScript](Countdown%20Timer/main.js) |
| [Netflix Landing Page](Netflix%20Landing%20Page/README.md) | Switches between English and Arabic, displays ten titles in a carousel, and opens preview dialogs. | [HTML](Netflix%20Landing%20Page/index.html) · [JavaScript](Netflix%20Landing%20Page/JS/main.js) |
| [Form Validation](Form%20Validation/README.md) | Checks username, email, Qatar phone number, and password formats as the user types. | [HTML](Form%20Validation/index.html) · [JavaScript](Form%20Validation/main.js) |

## Run locally

Open a task’s `index.html` with a local server such as VS Code Live Server. All six exercises run without a build step or package installation.

## What to explore

- **DOM Task** — Compare the HTML source with the browser’s Elements panel to see which elements JavaScript creates.
- **BOM Task** — Add two tasks with the same name, delete one, and refresh. Check the `Task` key in local storage to see how the saved list matches the page.
- **To-Do List** — Complete one task and reload the page. Inspect the `Tasks` key to see how the completion state is stored.
- **Countdown Timer** — The original target was December 31, 2026 at 23:59:59 local time. To see a live countdown, follow the [date change instructions](Countdown%20Timer/README.md#change-the-target-date).
- **Netflix Landing Page** — Switch to Arabic, move through the carousel, open a preview, and press Escape to close it.
- **Form Validation** — Enter `1mohamed`, remove the leading digit, then clear the field. Compare the error message and `aria-invalid` value at each step.
