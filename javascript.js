let tasks = [];

const taskInput = document.getElementById("taskInput");
const dueDateInput = document.getElementById("dueDateInput");
const todoList = document.getElementById("todoList");
const doingList = document.getElementById("doingList");
const doneList = document.getElementById("doneList");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");

loadTasks();

addBtn.addEventListener("click", addTask);
clearBtn.addEventListener("click", clearAll);

function addTask(){

    const taskName = taskInput.value.trim();
    const dueDate = dueDateInput.value;

    if(taskName === "" || dueDate === ""){
        alert("Please fill in all fields");
        return;
    }

    const task = {
        name: taskName,
        dueDate: dueDate,
        createdDate: new Date().toLocaleDateString(),
        status: "todo"
    };

    tasks.push(task);

    saveTasks();
    displayTasks();

    taskInput.value = "";
    dueDateInput.value = "";
}

function displayTasks(){

    todoList.innerHTML = "";
    doingList.innerHTML = "";
    doneList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const taskDiv = document.createElement("div");

        taskDiv.classList.add("task");

        taskDiv.innerHTML = `
            <h3>${task.name}</h3>

            <p><strong>Due:</strong> ${task.dueDate}</p>

            <p><strong>Created:</strong> ${task.createdDate}</p>

            <div class="task-buttons">

                <button
                class="edit-btn"
                onclick="editTask(${index})">
                Edit
                </button>

                <button
                class="delete-btn"
                onclick="deleteTask(${index})">
                Delete
                </button>

                <button
                class="move-btn"
                onclick="moveTask(${index})">
                Move
                </button>

            </div>
        `;

        if(task.status === "todo"){
            todoList.appendChild(taskDiv);
        }

        else if(task.status === "doing"){
            doingList.appendChild(taskDiv);
        }

        else{
            doneList.appendChild(taskDiv);
        }
    });
}

function moveTask(index){

    if(tasks[index].status === "todo"){
        tasks[index].status = "doing";
    }

    else if(tasks[index].status === "doing"){
        tasks[index].status = "done";
    }

    else{
        tasks[index].status = "todo";
    }

    saveTasks();
    displayTasks();
}

function editTask(index){

    const newName = prompt(
        "Edit Task Name:",
        tasks[index].name
    );

    if(newName && newName.trim() !== ""){
        tasks[index].name = newName;
    }

    saveTasks();
    displayTasks();
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();
    displayTasks();
}

function clearAll(){

    if(confirm("Delete all tasks?")){

        tasks = [];

        localStorage.removeItem("tasks");

        displayTasks();
    }
}

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function loadTasks(){

    const savedTasks =
        localStorage.getItem("tasks");

    if(savedTasks){
        tasks = JSON.parse(savedTasks);
    }

    displayTasks();
}