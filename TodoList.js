
let taskee=document.getElementById("input");
let button=document.getElementById("button");

let TodoList = JSON.parse(localStorage.getItem("tasks")) || [];
showTasks(TodoList);

button.addEventListener("click",()=>{
    let task=taskee.value;
    if(task==="") return;

    TodoList.push({id:Date.now(),data:task});

    showTasks(TodoList);
    localStorage.setItem("tasks", JSON.stringify(TodoList));

    taskee.value="";


});

function showTasks(TodoList){
   document.getElementById("AddTask").innerHTML= TodoList.map((obj,index)=>{
    return `<div> ${obj.data} <button onclick="remove(${index})">Delete</button></div> </br>`
    }).join("");
}

function remove(index){
    TodoList.splice(index,1);
    localStorage.setItem("tasks", JSON.stringify(TodoList));
    showTasks(TodoList);
}