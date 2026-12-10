import { tasks } from "./tasks.js";

export function exportTasks(){
    return JSON.stringify(tasks, null, 2)
}