const correctPassword = "1017";

function login() {
  const input = document.getElementById("password").value;
  if (input === correctPassword) {
    document.getElementById("login-screen").classList.add("hidden");
    document.getElementById("main-screen").classList.remove("hidden");
    generateTimetable();
    loadTodos();
  } else {
    document.getElementById("error").textContent = "パスワードが違います";
  }
}

function showTab(tabId) {
  const tabs = document.querySelectorAll(".tab-content");
  tabs.forEach(tab => tab.classList.add("hidden"));
  document.getElementById(tabId).classList.remove("hidden");
}

function generateTimetable() {
  const timetableData = [
    ["", "月", "火", "水", "木", "金"],
    ["1限", "プログラミング実習", "物理", "電子回路", "コンピュータ基礎", "英語"],
    ["2限", "プログラミング実習", "物理", "電子回路", "倫理", "微積分"],
    ["3限", "英語", "AIロボティクス", "体育", "微積分", "情報セキュリティ"],
    ["4限", "微積分", "AIロボティクス", "体育", "微積分", "情報セキュリティ"],
    ["5限", "微積分", "CGゲームデザイン", "英語", "物理", "情報実習"],
    ["6限", "英語", "CGゲームデザイン", "英語演習", "英語", "情報実習"],
    ["7限", "", "サイバーセキュリティ", "", "国語", ""],
    ["8限", "", "サイバーセキュリティ", "", "微積分演習", ""]
  ];

  let table = "<table>";
  timetableData.forEach(row => {
    table += "<tr>";
    row.forEach(cell => {
      table += "<td>" + cell + "</td>";
    });
    table += "</tr>";
  });
  table += "</table>";

  document.getElementById("timetable").innerHTML = table;
}

function addTodo() {
  const input = document.getElementById("todo-input");
  const text = input.value;
  if (text === "") return;
  

  createTodoElement(text);
  saveTodos();
  input.value = "";
}

function createTodoElement(text) {
  const li = document.createElement("li");
  li.classList.add("todo-item");

  const span = document.createElement("span");
  span.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "削除";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.onclick = function () {
    li.remove();
    saveTodos();
  };

  li.appendChild(span);
  li.appendChild(deleteBtn);

  document.getElementById("todo-list").appendChild(li);
}

function saveTodos() {
  const items = [];
  document.querySelectorAll(".todo-item span").forEach(span => {
    items.push(span.textContent);
  });
  localStorage.setItem("todos", JSON.stringify(items));
}

function loadTodos() {
  const saved = JSON.parse(localStorage.getItem("todos")) || [];
  saved.forEach(text => {
    createTodoElement(text);
  });
}