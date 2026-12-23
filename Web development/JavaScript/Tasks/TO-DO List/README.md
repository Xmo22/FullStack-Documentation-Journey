# To-Do List

A small task manager built with HTML, CSS, and vanilla JavaScript. Add tasks, mark them complete, and pick up where you left off after refreshing the page.

## Run locally

Open [index.html](index.html) in a modern browser. No packages or build step are required.

For consistent storage across reloads, serve the project folder over HTTP. If you have Python 3 installed, run this command from the folder containing this README.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local app](http://127.0.0.1:8000/). Use the same browser profile and address to access your saved tasks. Tasks stay in the browser and do not sync across devices.

## Using the app

- Type a task and press **Enter** or select **Add Task**. The app trims surrounding whitespace and rejects blank entries.
- Select a task to mark it complete. Select it again to undo. A checkmark and strikethrough indicate completion.
- Select **Delete** to remove one task, even when multiple tasks have the same title.
- Select **Delete All** to clear the list immediately. This button disappears when the list is empty.

## How it works

[index.html](index.html) contains the form, task container, and responsive styles. [main.js](main.js) manages the task data, DOM updates, and browser storage.

Each task in `arrayOfTasks` has three properties.

```json
{
  "id": 1798112345678,
  "title": "Review JavaScript events",
  "completed": false
}
```

On page load, the app reads the `Tasks` key from `localStorage`, parses the saved JSON, and renders the array. Each row stores its task ID in a `data-id` attribute. A single click listener on the list uses event delegation to handle completion and deletion, including for newly added rows.

Every change saves the updated array with `JSON.stringify()`. **Delete All** reuses the rendering and storage functions with an empty array, so old tasks stay deleted when a new task is added.

## Manual checks

| Action | Expected result |
| --- | --- |
| Submit only spaces | A validation message appears and the list stays unchanged. |
| Add two tasks with the same title and complete one | Only the selected task shows a checkmark. |
| Refresh the page | Both tasks return with their completion states preserved. |
| Delete one task and refresh | Only the remaining task appears. |
| Clear the list, add a new task, and refresh | Only the new task appears. |

## Learning context

I built the core application by following an Elzero Web School JavaScript walkthrough. I practiced connecting DOM events, arrays of objects, and browser storage. I used AI assistance to work through **Delete All** and refine the responsive layout, keyboard controls, and whitespace validation.
