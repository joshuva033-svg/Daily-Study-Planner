window.onload = function(){
loadTasks();
}
function addTask() {
let input = document.getElementById("taskInput");
if(input.value.trim() == "") {
alert("Please enter a task");
return;
}
let li = document.createElement("li");
li.innerHTML = `
${input.value}
<button onclick="removeTask(this)">Delete</button>
`;

document.getElementById("taskList").appendChild(li);

saveTask(input.value);

input.value = "";

}

function removeTask(button){

let taskText = button.parentElement.firstChild.textContent.trim();

deleteTask(taskText);

button.parentElement.remove();

}

function saveTask(task){

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks.push(task);

localStorage.setItem("tasks", JSON.stringify(tasks));

}

function loadTasks(){

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks.forEach(task => {

let li = document.createElement("li");

li.innerHTML = `
${task}
<button onclick="removeTask(this)">Delete</button>
`;

document.getElementById("taskList").appendChild(li);

});

}

function deleteTask(taskText){

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks = tasks.filter(task => task !== taskText);

localStorage.setItem("tasks", JSON.stringify(tasks));

}