let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

addBtn.addEventListener("click", addTask);
document.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});

function addTask() {
    if (taskInput.value.trim() === "") return alert("Please enter a task!");

    tasks.push({ text: taskInput.value, completed: false });
    taskInput.value = "";
    saveTasks();
    displayTasks();
}

function displayTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
            <span>${task.text}</span>
            <div class="icons">
                <i class="fa-solid fa-check check" onclick="toggleComplete(${index})"></i>
                <i class="fa-solid fa-pen edit" onclick="editTask(${index})"></i>
                <i class="fa-solid fa-trash delete" onclick="deleteTask(${index})"></i>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks();
}

function editTask(index) {
    let newTask = prompt("Edit task:", tasks[index].text);
    if (newTask !== null && newTask.trim() !== "") {
        tasks[index].text = newTask;
        saveTasks();
        displayTasks();
    }
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 🌙 DARK MODE
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});