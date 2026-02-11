
function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskDateTime = document.getElementById("taskDateTime");
    const priority = document.getElementById("chosen");

    const taskText = taskInput.value.trim();
    const taskTime = taskDateTime.value;
    const taskPriority = priority.value;

    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    
    const li = document.createElement("li");

    li.innerHTML = `
        <strong>${taskText}</strong><br>
        <span>${taskTime ? taskTime : "No date/time set"}</span><br>
        <span class="priority ${taskPriority.toLowerCase()}">Priority: ${taskPriority}</span>
        <button class="remove-btn"></button>
    `;

   
    li.querySelector(".remove-btn").onclick = function () {
        li.remove();
    };

    document.getElementById("taskList").appendChild(li);

    // Clear input fields
    taskInput.value = "";
    taskDateTime.value = "";
    priority.selectedIndex = 0;
}


document.querySelector(".deletebtn").addEventListener("click", function () {
    document.getElementById("taskList").innerHTML = "";
});

  