
const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

function updateCount() {
    const tasks = taskList.querySelectorAll("li");

    const completed = taskList.querySelectorAll(
        "li.completed"
    );

    totalTasks.innerText = tasks.length;
    completedTasks.innerText = completed.length;
}

function addNewTask() {

    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    
    const li = document.createElement("li");

    
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    
    const span = document.createElement("span");
    span.innerText = task;
    span.className = "task-text";

    
    checkbox.addEventListener("change", function() {

        li.classList.toggle("completed", checkbox.checked);

        updateCount();

    });

    
    const deleteButton = document.createElement("button");

    deleteButton.innerText = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", function() {

        li.remove();

        updateCount();

    });

   
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

   
    taskList.appendChild(li);

    
    taskInput.value = "";

    updateCount();
}


addTask.addEventListener("click", addNewTask);


taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        addNewTask();
    }

});

updateCount();
