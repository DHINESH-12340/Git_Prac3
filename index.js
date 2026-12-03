let t = [];

function addTask(task) {
    t.push(task);
    console.log("Task added:", task);
}

function viewTasks() {
    console.log("My To-Do List:");

    t.forEach((task, index) => {
        console.log(index + 1 + ". " + task);
    });
}

function deleteTask(index) {
    t.splice(index - 1, 1);
    console.log("Task deleted!");
}

// Add tasks
addTask("Learn JavaScript");
addTask("Complete Assignment");
addTask("Practice Coding");

// View tasks
viewTasks();

// Delete task
deleteTask(2);

// View updated tasks
viewTasks();
