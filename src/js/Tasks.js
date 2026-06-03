import Task from "./Task";

export default class Tasks {
  constructor(pinnedList, allTasksList, noPinned, noTasks) {
    this.tasks = [];
    this.allTasksList = allTasksList;
    this.pinnedList = pinnedList;
    this.noPinned = noPinned;
    this.noTasks = noTasks;
    this.currentQuery = "";
  }

  add(name) {
    const task = new Task(name);
    this.tasks.push(task);
  }

  pin(task) {
    task.pinned = !task.pinned;
  }

  filter(query) {
    return this.tasks.filter((el) =>
      el.name.toLowerCase().startsWith(query.toLowerCase()),
    );
  }

  render(query = "") {
    this.currentQuery = query;
    const filtered = query
      ? this.filter(query)
      : this.tasks.filter((el) => !el.pinned);

    this.allTasksList.innerHTML = "";
    this.pinnedList.innerHTML = "";

    const createLi = (el, isPinned = false) => {
      const li = document.createElement("li");
      li.textContent = el.name;
      const btn = document.createElement("button");
      btn.classList.add("pin-btn");
      if (isPinned) btn.textContent = "V";
      btn.addEventListener("click", () => {
        this.pin(el);
        this.render(this.currentQuery);
      });
      li.append(btn);
      return li;
    };

    this.tasks
      .filter((el) => el.pinned)
      .forEach((el) => {
        const li = createLi(el, true);
        this.pinnedList.append(li);
      });

    filtered.forEach((el) => {
      const li = createLi(el);
      this.allTasksList.append(li);
    });

    if (filtered.length === 0 && query) {
      this.noTasks.removeAttribute("hidden");
    } else {
      this.noTasks.setAttribute("hidden", "");
    }

    if (this.pinnedList.children.length === 0) {
      this.noPinned.removeAttribute("hidden");
    } else {
      this.noPinned.setAttribute("hidden", "");
    }
  }
}
