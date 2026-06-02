let taskCount = 0;

const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCountText = document.getElementById("taskCount");

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});

clearBtn.addEventListener("click", function() {
  taskList.innerHTML = "";
  taskCount = 0;
  updateTaskCount();
});

function addTask() {

  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
    <span>${taskText}</span>

    <div class="buttons">

      <button class="complete-btn">
        ✓
      </button>

      <button class="delete-btn">
        ✕
      </button>

    </div>
  `;

  const completeBtn = li.querySelector(".complete-btn");
  const deleteBtn = li.querySelector(".delete-btn");

  completeBtn.addEventListener("click", function() {
    li.querySelector("span").classList.toggle("completed");
  });

  deleteBtn.addEventListener("click", function() {
    li.remove();

    taskCount--;
    updateTaskCount();
  });

  taskList.appendChild(li);

  taskCount++;
  updateTaskCount();

  taskInput.value = "";
}

function updateTaskCount() {
  taskCountText.textContent = taskCount;
}