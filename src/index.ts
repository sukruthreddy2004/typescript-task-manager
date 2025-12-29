interface Task {
  id: number;
  title: string;
  completed: boolean;
}

let tasks: Task[] = [];

function addTask(title: string): void {
  const newTask: Task = {
    id: tasks.length + 1,
    title,
    completed: false,
  };
  tasks.push(newTask);
}

function listTasks(): void {
  tasks.forEach(task => {
    console.log(
      '${task.id}. ${task.title} - ${task.completed ? "Done" : "Pending"}'
    );
  });
}

function completeTask(id: number): void {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = true;
  }
}

// Demo
addTask("Learn TypeScript");
addTask("Practice refactoring");
completeTask(1);
listTasks();
