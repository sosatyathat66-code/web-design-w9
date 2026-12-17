// ----------------------------------------------------------------------------
// FUNCTIONS
// ----------------------------------------------------------------------------

function addItem() {
  // 1- Create a new task
  // TODO
  const task = {};

  //  2- Set the description from the text field
  // TODO
  task.description = document.getElementById("description").value;

  // 3- Set the priority from select field
  // TODO
  task.priority = document.getElementById("priority").value;

  // 4- Add the new object to the array
  // TODO
  tasks.push(task);

  const taskElement = document.createElement("div");
  taskElement.className = "item";
  taskElement.textContent = `${task.description} - ${task.priority}`;
  if (task.priority === "High") {
    taskElement.style.backgroundColor = "red";
  }
  document.querySelector(".container").appendChild(taskElement);

  console.log(tasks);
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------

let tasks = [];

// run the function addItem when you click on the button
let addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);
