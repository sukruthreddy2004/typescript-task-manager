var tasks = [];
function addTask(title) {
    var newTask = {
        id: tasks.length + 1,
        title: title,
        completed: false,
    };
    tasks.push(newTask);
}
function listTasks() {
    tasks.forEach(function (task) {
        console.log("".concat(task.id, ". ").concat(task.title, " - ").concat(task.completed ? "Done" : "Pending"));
    });
}
function completeTask(id) {
    var task = tasks.find(function (t) { return t.id === id; });
    if (task) {
        task.completed = true;
    }
}
// Demo
addTask("Learn TypeScript");
addTask("Practice refactoring");
completeTask(1);
listTasks();
