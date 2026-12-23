let input = document.querySelector(".input");
let form = document.querySelector(".form");
let tasksDiv = document.querySelector(".tasks");
let deleteAll = document.querySelector(".delete-all");

// Empty Array To Store The Tasks
let arrayOfTasks = [];


getDatafromLocalStorage();

// Add Task

form.onsubmit = function(event){
    event.preventDefault();
    const taskText = input.value.trim();

    if (taskText === "") {
        input.setCustomValidity("Enter a task before adding it.");
        input.reportValidity();
        return;
    }

    addTasktoArray(taskText);
    input.value = "";
    input.focus();
};

input.oninput = function(){
    input.setCustomValidity("");
};

// Click on Task Element
tasksDiv.addEventListener("click" , (e) => {

    // Delete button
    if(e.target.classList.contains("del")){

        // Remove Task from LocalStorage
        deleteTaskwith(e.target.parentElement.getAttribute("data-id"));

        // Remove Element From page
        e.target.parentElement.remove();


    }

    // Task Element
    if(e.target.classList.contains("task")){
        // Toogle Completed For the task
        togglestatus(e.target.parentElement.getAttribute("data-id"));

        const completed = e.target.classList.toggle("done");
        e.target.setAttribute("aria-pressed", completed);
    }
});

function addTasktoArray(taskText){
    const task = {
        id: Date.now(),
        title: taskText,
        completed: false,
    };
    arrayOfTasks.push(task);

    // Add Tasks to Page
    addElementstoPage(arrayOfTasks);

    // Add Tasks To Local Storage
    addDataToLocalStorage(arrayOfTasks)
}

function addElementstoPage(arrayOfTasks){
      // Empty Tasks Div
    tasksDiv.innerHTML = "";

     // Looping On Array Of Tasks
    arrayOfTasks.forEach((task) => {
        // Create main Div
        let div = document.createElement("div");
        div.className = "task-row";
        div.setAttribute("data-id", task.id);

        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = task.completed ? "task done" : "task";
        toggle.setAttribute("aria-pressed", task.completed);
        toggle.textContent = task.title;
        div.appendChild(toggle);

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "del";
        removeButton.textContent = "Delete";
        removeButton.setAttribute("aria-label", "Delete " + task.title);
        div.appendChild(removeButton);

        // Add Tasks Div to main Container
        tasksDiv.appendChild(div);

    });
}

function addDataToLocalStorage(arrayOfTasks){
    window.localStorage.setItem("Tasks" , JSON.stringify(arrayOfTasks))
}

function getDatafromLocalStorage(){
    let data = window.localStorage.getItem("Tasks");

    if(data){
        arrayOfTasks = JSON.parse(data);
        addElementstoPage(arrayOfTasks);
    }
}

function deleteTaskwith(taskId) {

  arrayOfTasks = arrayOfTasks.filter((task) => task.id != taskId);
  addDataToLocalStorage(arrayOfTasks);
}

function togglestatus(taskId){
 for (let i = 0; i < arrayOfTasks.length; i++) {
    if (arrayOfTasks[i].id == taskId) {
      arrayOfTasks[i].completed == false ? (arrayOfTasks[i].completed = true) : (arrayOfTasks[i].completed = false);
    }
  }
  addDataToLocalStorage(arrayOfTasks);
}

// Delete All Tasks
deleteAll.onclick = function(){
    arrayOfTasks = [];
    addElementstoPage(arrayOfTasks);
    addDataToLocalStorage(arrayOfTasks);
}
