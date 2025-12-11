export function displayTodos(data) {
  const englishTasks = [
    "completing the assignments",
    "cleaning the room",
    "dusting the table",
    "washing the clothes",
    "buying groceries",
    "reading a book",
    "going for a walk",
    "watering the plants",
    "studying JavaScript",
    "organizing the desk"
  ];

  let container = document.getElementById("todo-container");
  container.innerHTML = "";

  data.forEach((item, index) => {
    let englishTask = englishTasks[index % englishTasks.length];

    let card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <p><b>Task:</b> ${englishTask}</p>
      <p><b>Status:</b> ${item.completed ? "✔ Done" : "❌ Not done yet"}</p>
    `;

    container.appendChild(card);
  });
}
