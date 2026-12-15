const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load saved tasks on page load
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return;

    tasks.push({ text: text, completed: false });
    taskInput.value = "";
    saveAndRender();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveAndRender();
}

function deleteTask(index, event) {
    event.stopPropagation(); // Prevents triggering toggleTask when clicking Delete
    tasks.splice(index, 1);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <span onclick="toggleTask(${index})">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${index}, event)">Delete</button>
        `;

        taskList.appendChild(li);
    });
}

// Allow pressing "Enter" key to add a task
taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") addTask();
});