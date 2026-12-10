import { tasks } from "./tasks.js";

export function markCompleted(id){
    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i].id === id) {
        tasks[i].completed = true
        console.log(`\nTask "${tasks[i].title}" was marked completed.`)
        return;
      }
    }
    console.log(`\nCan't mark task completed. There is no task with id: ${id}.`);
  }