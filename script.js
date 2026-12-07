const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");

const progressBar = document.querySelector("#progress-bar");
const doneCount = document.querySelector("#done-count");
const totalCount = document.querySelector("#total-count");
const progressMessage = document.querySelector("#progress-message");

let tasks = JSON.parse(localStorage.getItem("tasks")) ?? [];


// ====================================================
// LOCAL STORAGE
// ====================================================

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ====================================================
// ADD TASK
// ====================================================

function addTask(taskText) {
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };
    tasks.push(task);
    saveTasks();
    renderTasks();
}


// ====================================================
// RENDER TASKS
// ====================================================

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((taskData) => {

        const task = document.createElement("li");
        task.classList.add("task");

        task.dataset.id = taskData.id;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("task__checkbox");
        checkbox.id = `task-${taskData.id}`;
        checkbox.checked = taskData.completed;

        const label = document.createElement("label");
        label.classList.add("task__label");
        label.textContent = taskData.text;
        label.htmlFor = checkbox.id;

        const actions = document.createElement("div");
        actions.classList.add("task__actions");


        // EDIT BUTTON
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.classList.add(
            "icon-btn",
            "icon-btn--edit"
        );
        editButton.setAttribute("aria-label", "Edit task");

        const editIcon = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "svg"
        );

        editIcon.setAttribute("viewBox", "0 0 24 24");
        editIcon.setAttribute("aria-hidden", "true");

        const editPath = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "path"
        );

        editPath.setAttribute(
            "d",
            "M4 20h4l10.5-10.5a2.1 2.1 0 0 0-4-4L4 16v4z"
        );

        editIcon.append(editPath);
        editButton.append(editIcon);


        // DELETE BUTTON
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.classList.add(
            "icon-btn",
            "icon-btn--delete"
        );
        deleteButton.setAttribute("aria-label", "Delete task");

        const deleteIcon = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "svg"
        );

        deleteIcon.setAttribute("viewBox", "0 0 24 24");
        deleteIcon.setAttribute("aria-hidden", "true");

        const deletePath = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "path"
        );

        deletePath.setAttribute(
            "d",
            "M5 7h14M10 11v6M14 11v6M6 7l1 12h10l1-12M9 7V4h6v3"
        );

        deleteIcon.append(deletePath);
        deleteButton.append(deleteIcon);


        // APPEND
        actions.append(editButton, deleteButton);

        task.append(
            checkbox,
            label,
            actions
        );

        taskList.append(task);
    });

    updateProgress();
}


// ====================================================
// FORM SUBMIT
// ====================================================

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = taskInput.value.trim();
    if (text === "") return;

    addTask(text);
    taskInput.value = "";
});


// ====================================================
// DELETE + EDIT
// ====================================================

taskList.addEventListener("click", (event) => {

    // DELETE
    const deleteButton = event.target.closest(".icon-btn--delete");

    if (deleteButton) {

        const task = deleteButton.closest(".task");
        const id = Number(task.dataset.id);

        tasks = tasks.filter(
            (taskData) => taskData.id !== id
        );

        saveTasks();
        renderTasks();

        return;
    }


    // EDIT
    const editButton = event.target.closest(".icon-btn--edit");

    if (editButton) {

        const task = editButton.closest(".task");
        const id = Number(task.dataset.id);

        const taskData = tasks.find(
            (taskData) => taskData.id === id
        );

        const newText = prompt(
            "Edit task:",
            taskData.text
        );

        if(newText !== null && newText.trim() !== ""){
            taskData.text = newText.trim();
            saveTasks();
            renderTasks();
        }
    }
});


// ====================================================
// CHECKBOX
// ====================================================

taskList.addEventListener("change", (event) => {

    if(!event.target.classList.contains("task__checkbox"))
        return;

    const task = event.target.closest(".task");
    const id = Number(task.dataset.id);

    const taskData = tasks.find(
        (taskData) => taskData.id === id
    );

    taskData.completed = event.target.checked;

    saveTasks();
    updateProgress();
});


// ====================================================
// PROGRESS
// ====================================================

function updateProgress() {
    const total = tasks.length;

    let completed = 0; 
    tasks.forEach((task) => {
        if (task.completed) 
            completed++;
    });

    doneCount.textContent = completed;
    totalCount.textContent = total;

    progressBar.max = total;
    progressBar.value = completed;

    if (total === 0) {
        progressMessage.textContent = "No tasks yet";
        emptyState.hidden  = false;

    } else if (completed === total) {
        progressMessage.textContent = "All done!";
        emptyState.hidden = true;
        Confetti();

    } else {
        progressMessage.textContent = "Keep it up!";
        emptyState.hidden = true;

    }
}

// ====================================================
// CONFETTI ANIMATION
// ====================================================

const Confetti = () =>{
    const count = 200,
    defaults = { origin: { y: .7 } };

    function fire(particleRatio, opts) {
    confetti(Object.assign({}, defaults, opts, { particleCount: Math.floor(count * particleRatio) }));
    }
    fire(.25, {
    spread: 26,
    startVelocity: 55
    });
    fire(.2, { spread: 60 });
    fire(.35, {
    spread: 100,
    decay: .91,
    scalar: .8
    });
    fire(.1, {
    spread: 120,
    startVelocity: 25,
    decay: .92,
    scalar: 1.2
    });
    fire(.1, {
    spread: 120,
    startVelocity: 45
    });
}

// ====================================================
// INITIAL RENDER
// ====================================================

renderTasks();
