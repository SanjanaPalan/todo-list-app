let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask(){

let input = document.getElementById("taskInput");
let task = input.value;

if(task === ""){
alert("Enter a task");
return;
}

tasks.push(task);

localStorage.setItem("tasks", JSON.stringify(tasks));

input.value = "";

displayTasks();

}

function displayTasks(){

let list = document.getElementById("taskList");

list.innerHTML = "";

tasks.forEach(function(task,index){

let li = document.createElement("li");

li.innerText = task;

let btn = document.createElement("button");
btn.innerText = "Delete";

btn.onclick = function(){

tasks.splice(index,1);

localStorage.setItem("tasks", JSON.stringify(tasks));

displayTasks();

};

li.appendChild(btn);

list.appendChild(li);

});

}

displayTasks();