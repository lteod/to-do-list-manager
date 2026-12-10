import { tasks } from "./tasks.js";

export function showTasks() {
    for (let i = 0; i < tasks.length; i++) {
        const completed = (tasks[i].completed) ? "x" : " "
        console.log(`[${completed}] ${tasks[i].id} - ${tasks[i].title}`)
    }
  }