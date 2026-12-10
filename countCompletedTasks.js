import { tasks } from "./tasks.js";

export function countCompletedTasks() {
    let completedTasks = 0
    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i].completed == true) {
        completedTasks += 1
      }
    }
    return console.log (`\nCompleted tasks: ${completedTasks}`)
}