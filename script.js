function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") return;

    const li = document.createElement("li");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Task text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Toggle completion
    checkbox.onchange = function () {
        toggleTask(checkbox, span);
    };

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.onclick = function () {
        deleteTask(li);
    };

    // Append everything
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}

function deleteTask(taskElement) {
    taskElement.remove();
}

function toggleTask(checkbox, taskSpan) {
    if (checkbox.checked) {
        taskSpan.style.textDecoration = "line-through";
        taskSpan.style.opacity = "0.6";
    } else {
        taskSpan.style.textDecoration = "none";
        taskSpan.style.opacity = "1";
    }
}