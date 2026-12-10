import { tasks } from "./tasks.js";

export function addTasks(title){
  if (title == '' || title == ' ') {
    console.log("\nInvalid title. Please enter the title with at least one character.");
    return;
  }
  
let new_id = tasks.length > 0
? Math.max(...tasks.map(task => task.id)) + 1
: 1

const new_task = {
  id: new_id,
  title: title,
  completed: false
}
tasks.push(new_task)
}