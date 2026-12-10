import { tasks } from "./tasks.js";

export function addTasks(title, priority = 'high', dueDate = '2027-10-15'){
  if (title == '' || title == ' ') {
    console.log("\nInvalid title. Please enter the title with at least one character.");
    return;
  }
  
const new_id = tasks.length > 0
? Math.max(...tasks.map(task => task.id)) + 1
: 1

const new_task = {
  id: new_id,
  title: title,
  completed: false,
  priority: priority,
  dueDate: dueDate
}
tasks.push(new_task)
}