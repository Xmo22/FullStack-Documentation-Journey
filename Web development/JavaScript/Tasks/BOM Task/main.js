const task = document.querySelector("input");
const addButton = document.querySelector(".box button");
const list = document.querySelector(".list");

let arr = [];
const savedTasks = window.localStorage.getItem("Task");

if (savedTasks) {
    arr = savedTasks.split("|");
}

function renderTasks() {
    // Rebuild the rows so each button has the current index.
    list.textContent = "";

    arr.forEach((item, index) => {
        const row = document.createElement("div");
        row.className = "task";

        const p = document.createElement("p");
        p.textContent = item;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete";
        deleteButton.textContent = "Delete";


        deleteButton.addEventListener("click", () => {
            arr = arr.filter((taskText, currentIndex) => currentIndex !== index);
            saveAndRenderTasks();
        });

        row.append(p, deleteButton);
        list.appendChild(row);
    });
}

function saveAndRenderTasks() {
    window.localStorage.setItem("Task", arr.join("|"));
    renderTasks();
}

renderTasks();

addButton.addEventListener("click", () => {
    const taskText = task.value.trim();

    if (taskText !== "" && !taskText.includes("|")) {
        arr.push(taskText);
        saveAndRenderTasks();
        task.value = "";
    }
});
