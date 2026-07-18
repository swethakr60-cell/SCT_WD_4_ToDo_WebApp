const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", addTask);

function addTask() {
    if (taskInput.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <div>
            <strong>${taskInput.value}</strong><br>
            <small>${taskDate.value} ${taskTime.value}</small>
        </div>
        <div>
            <button onclick="completeTask(this)">✔</button>
            <button onclick="editTask(this)">✏</button>
            <button onclick="deleteTask(this)">🗑</button>
        </div>
    `;

    taskList.appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
}

function completeTask(button) {
    button.parentElement.parentElement.classList.toggle("completed");
}

function editTask(button) {
    const task = button.parentElement.parentElement.querySelector("strong");

    const newTask = prompt("Edit Task:", task.innerText);

    if (newTask !== null && newTask.trim() !== "") {
        task.innerText = newTask;
    }
}

function deleteTask(button) {
    button.parentElement.parentElement.remove();
}