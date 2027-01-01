const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const counter = document.getElementById("task-counter");
const clearDoneBtn = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = [];
let currentFilter = "all";

function updateCounter() {
  const remaining = tasks.filter((task) => !task.done).length;
  counter.textContent = `${remaining} remaining`;
}

function renderTasks() {
  list.innerHTML = "";

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "completed") return task.done;
    return true;
  });

  for (const task of filteredTasks) {
    const li = document.createElement("li");
    li.className =
      "flex items-center justify-between gap-3 bg-white/90 border border-[#654D3E]/40 rounded-xl px-3.5 py-2.5";

    const label = document.createElement("label");
    label.className = "flex items-center gap-3 min-w-0 flex-1 cursor-pointer";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.className = "h-4 w-4 accent-[#8D9059] rounded cursor-pointer shrink-0";

    const text = document.createElement("span");
    text.textContent = task.text;
    text.className = task.done
      ? "text-sm sm:text-base break-words line-through text-[#654D3E]/55"
      : "text-sm sm:text-base break-words";

    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      renderTasks();
      updateCounter();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Delete";
    deleteBtn.className =
      "text-xs font-semibold text-[#654D3E]/70 hover:text-[#654D3E] px-2 py-1 rounded-md hover:bg-[#C5C598]/50 transition-colors shrink-0 cursor-pointer";

    deleteBtn.addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      renderTasks();
      updateCounter();
    });

    label.append(checkbox, text);
    li.append(label, deleteBtn);
    list.appendChild(li);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  tasks.push({
    id: Date.now(),
    text: text,
    done: false,
  });

  input.value = "";
  renderTasks();
  updateCounter();
});

for (const btn of filterButtons) {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
}

clearDoneBtn.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.done);
  renderTasks();
  updateCounter();
});

renderTasks();
updateCounter();