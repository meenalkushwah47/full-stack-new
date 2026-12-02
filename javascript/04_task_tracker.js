/*
TASK 4: Task Tracker
Topics: arrays, objects, filter, forEach
Show pending tasks and count completed tasks.
*/

const tasks = [
  { title: "Practice arrays", completed: true },
  { title: "Solve 2 DSA problems", completed: false },
  { title: "Revise callbacks", completed: true },
  { title: "Push code to GitHub", completed: false }
];

const pendingTasks = tasks.filter(task => !task.completed);
const completedCount = tasks.filter(task => task.completed).length;

console.log("Pending tasks:");
pendingTasks.forEach((task, index) => console.log(`${index + 1}. ${task.title}`));
console.log("Completed tasks:", completedCount);
