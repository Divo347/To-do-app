const newTask = document.querySelector('#newTask')
const taskInput = document.querySelector('#TaskInput')
const taskList = document.querySelector('#task-list')

let tasks = []

function updateTaskList(){
    taskList.innerHTML = ''

    tasks.forEach((task, index) => {
        const listItem = document.createElement('li')

        listItem.innerHTML = `
        <div class="taskItem">
            <div class="task" ${task.completed ? 'completed': ''}>
                <input type="checkbox" class="checkbox" ${
                    task.completed ? "checked" : ""}>
                <p>${task.text}</p>
            </div>
            <div class="icons">
                <img src="" onclick="editTask(${index})">
                <img src="" onclick="deleteTask(${index})">
            </div>
        </div>
        `
        listItem.addEventListener('change', () => toggleTaskComplete(index))
        taskList.append(listItem)
    })
}

newTask.onclick = (e) => {
    e.preventDefault()

    addTask()
}

function addTask(){
    const text = taskInput.value.trim()

    if(text){
        tasks.push({text: text, completed: false })
    }
}