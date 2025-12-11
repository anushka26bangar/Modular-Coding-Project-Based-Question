import { displayTodos } from "./displayTodos.js";

let loggedIn = localStorage.getItem("loggedIn");

if (!loggedIn) {
  alert("Please login first!");
  window.location.href = "login.html";
}

async function fetchTodos() {
  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/todos");
    let data = await res.json();

    displayTodos(data.slice(0, 10)); // show 10 tasks
  } catch (err) {
    console.error("Error fetching todos:", err);
  }
}

fetchTodos();
