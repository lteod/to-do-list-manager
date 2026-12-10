import { countTasks } from "./countTasks.js";
import { countCompletedTasks } from "./countCompletedTasks.js";

export function showStatistics(){
    const totalTasks = countTasks();
    const completedTasks = countCompletedTasks();
    const openTasks = totalTasks - completedTasks;
    
    const completionRate = totalTasks === 0
    ? 0
    : (completedTasks / totalTasks) * 100;
    
    console.log(`\nSTATISTICS:\n`);
    console.log(`Total Tasks: ${totalTasks}`);
    console.log(`Completed: ${completedTasks}`);
    console.log(`Open: ${openTasks}`);
    console.log(`Completion Rate: ${completionRate}%`);
}