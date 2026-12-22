# JavaScript BOM Task — To-Do List

A vanilla JavaScript exercise from Elzero Web School, Add tasks, delete individual entries, and reload the page to see how `localStorage` preserves the list.

## Run locally

Serve this folder with a local web server such as VS Code Live Server and open [index.html](index.html). No build step or dependencies are required. Use the same browser and local address, including the port, to access the same saved tasks.

## How it works

[index.html](index.html) defines the input, **Add Task** button, empty list, and responsive styles. [main.js](main.js) keeps the current tasks in an array called `arr`.

1. **Load** — Read the `Task` key from `localStorage`. If it contains text, split it into tasks with `split("|")`. Call `renderTasks()` to display the list.
2. **Add** — Trim the input, reject empty text or text containing `|`, and append valid tasks with `push()`. Clear the input after a successful addition.
3. **Delete** — Use `filter()` to keep every task except the one at the clicked row’s index.
4. **Save and display** — After each addition or deletion, `saveAndRenderTasks()` writes the updated list using `join("|")` and rebuilds the rows.

## Why duplicate tasks work

For the list `["Study JS", "Read", "Study JS"]`, clicking the first **Delete** button removes only index `0`. The result is `["Read", "Study JS"]`.

Each button’s click handler forms a **closure** over the index from its own `forEach()` callback. Rebuilding the rows after deletion gives the remaining buttons their updated indexes.

## Storage format

The array `["Study JS", "Read"]` is saved as `Study JS|Read` under the key `Task`. The pipe character separates tasks, so the input rejects it. Deleting the last task leaves an empty string under the same key.

## Manual checks

- Add two tasks, refresh, and add a third. All three should remain visible.
- Add two identical tasks and delete one. The other should remain after a refresh.
- Try submitting spaces or `HTML|CSS`. Neither should create a row.
- Delete every task and refresh. The list should stay empty.

## Learning context

This was a guided implementation of a course exercise. AI assistance covered debugging, restoring saved tasks, styling, and implementing deletion and rendering.
