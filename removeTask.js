import { tasks } from "./tasks.js";

export function removeTask(id) {
    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i].id === id) {
        const task_title = tasks[i].title
        tasks.splice(i, 1)
        console.log(`\nTask "${task_title}" was deleted.`)
        return;
      }
    }
    console.log(`\nCan't delete a task. There is no task with id: ${id}.`)
  }