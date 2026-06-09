const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.textContent = "🌙 Dark Mode";
    } else {
        themeBtn.textContent = "☀️ Light Mode";
    }

});

function updateStats() {

    const tasks = document.querySelectorAll(".task-item");

    const completed = document.querySelectorAll(".completed");

    totalTasks.textContent = tasks.length;

    completedTasks.textContent = completed.length;

    pendingTasks.textContent =
        tasks.length - completed.length;
}

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    const li = document.createElement("li");

    li.classList.add("task-item");

    li.innerHTML = `
        <span>${taskText}</span>

        <div class="task-actions">

            <button class="complete-btn">
                ✓
            </button>

            <button class="delete-btn">
                🗑
            </button>

        </div>
    `;

    taskList.appendChild(li);

    taskInput.value = "";

    updateStats();

    setupTaskButtons();
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {
        addTask();
    }

});

function setupTaskButtons() {

    const completeButtons =
        document.querySelectorAll(".complete-btn");

    const deleteButtons =
        document.querySelectorAll(".delete-btn");

    completeButtons.forEach(button => {

        button.onclick = function () {

            const task =
                this.parentElement.parentElement;

            task.classList.toggle("completed");

            updateStats();
        };

    });

    deleteButtons.forEach(button => {

        button.onclick = function () {

            const task =
                this.parentElement.parentElement;

            task.remove();

            updateStats();
        };

    });

}

updateStats();