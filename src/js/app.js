import Task from "./Task";
import Tasks from "./Tasks";

const form = document.querySelector("form");
const pinnedList = document.querySelector("#pinned-list");
const allTasksList = document.querySelector("#all-tasks-list");
const noPinned = document.querySelector("#no-pinned");
const noTasks = document.querySelector("#no-tasks");
const inputTask = document.querySelector("#input-task");
const errorMsg = document.querySelector(".error");
const tasks = new Tasks(pinnedList, allTasksList, noPinned, noTasks);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = inputTask.value;

  if (!name) {
    errorMsg.removeAttribute("hidden");
    return;
  }

  errorMsg.setAttribute("hidden", "");

  tasks.add(name);
  tasks.render();
  inputTask.value = "";
});

inputTask.addEventListener("input", (e) => {
  tasks.render(e.target.value);
});
