const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearCompleted = document.getElementById("clearCompleted");

const filterButtons = document.querySelectorAll(".filter");

let tasks = [];
let currentFilter = "all";

loadTasks();

addBtn.addEventListener("click", addTask);

input.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        addTask();
    }

});

function addTask(){

    const text = input.value.trim();

    if(text===""){

        alert("Please enter a task.");

        return;
    }

    tasks.push({

        text:text,

        completed:false

    });

    input.value="";

    saveTasks();

    displayTasks();
}

function displayTasks(){

    taskList.innerHTML="";

    let remaining=0;

    tasks.forEach((task,index)=>{

        if(currentFilter==="active" && task.completed) return;

        if(currentFilter==="completed" && !task.completed) return;

        const li=document.createElement("li");

        li.innerHTML=`

        <div class="left">

            <input type="checkbox"

            ${task.completed ? "checked":""}

            onchange="toggleTask(${index})">

            <span class="${task.completed ? "completed":""}">

            ${task.text}

            </span>

        </div>

        <i class="fa-solid fa-trash delete"

        onclick="deleteTask(${index})"></i>

        `;

        taskList.appendChild(li);

        if(!task.completed) remaining++;

    });

    taskCount.textContent=`${remaining} Tasks Left`;
}

function toggleTask(index){

    tasks[index].completed=!tasks[index].completed;

    saveTasks();

    displayTasks();
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    displayTasks();
}

clearCompleted.addEventListener("click",()=>{

    tasks=tasks.filter(task=>!task.completed);

    saveTasks();

    displayTasks();
});

filterButtons.forEach(btn=>{

    btn.addEventListener("click",()=>{

        filterButtons.forEach(b=>b.classList.remove("active"));

        btn.classList.add("active");

        currentFilter=btn.dataset.filter;

        displayTasks();

    });

});

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function loadTasks(){

    const stored=localStorage.getItem("tasks");

    if(stored){

        tasks=JSON.parse(stored);
    }

    displayTasks();
}