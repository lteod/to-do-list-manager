import { tasks } from "./tasks.js";

export function addTask(title, priority = 'high', dueDate = '2027-10-15'){
  if (!title || title.trim() === '') {
    console.log('\nInvalid title. Task title cannot be empty.');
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