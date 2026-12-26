const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const countEl = document.getElementById("todo-count");

function updateCount() {
  const remaining = list.querySelectorAll("li:not(.done)").length;
  countEl.textContent = "Còn " + remaining + " việc chưa hoàn thành";
}

function createItem(text) {
  const li = document.createElement("li");
  const label = document.createElement("label");
  const cb = document.createElement("input");
  cb.type = "checkbox";
  const span = document.createElement("span");
  span.textContent = text;
  label.appendChild(cb);
  label.appendChild(span);

  const del = document.createElement("button");
  del.type = "button";
  del.className = "btn-del";
  del.textContent = "Xoá";

  li.appendChild(label);
  li.appendChild(del);
  return li;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  list.appendChild(createItem(text));
  input.value = "";
  updateCount();
});

list.addEventListener("click", function (e) {
  if (e.target.classList.contains("btn-del")) {
    e.target.closest("li").remove();
    updateCount();
  }
});

list.addEventListener("change", function (e) {
  if (e.target.type === "checkbox") {
    e.target.closest("li").classList.toggle("done", e.target.checked);
    updateCount();
  }
});

updateCount();
