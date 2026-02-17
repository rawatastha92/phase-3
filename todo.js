let tasks = [];

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") return;

  tasks.push(taskText);
  input.value = "";
  showTasks();
}

function showTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerText = task;

    li.onclick = () => li.classList.toggle("done");

    const delBtn = document.createElement("span");
    delBtn.innerText = "❌";
    delBtn.className = "delete";
    delBtn.onclick = (e) => {
      e.stopPropagation(); // stop done toggle
      deleteTask(index);
    };

    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

function deleteTask(index) {
  tasks.splice(index, 1);
  showTasks();
}
