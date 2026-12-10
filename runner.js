import { addTasks } from "./addTask.js";
import { countCompletedTasks } from "./countCompletedTasks.js";
import { countTasks } from "./countTasks.js";
import { markCompleted } from "./markCompleted.js";
import { removeTask } from "./removeTask.js";
import { showTasks } from "./showTasks.js";
import { findTask  } from "./findTask.js";
import { exportTasks  } from "./exportTasks.js";
import { sortByPriority } from "./sortByPriority.js";
import { sortByName } from "./sortByName.js";
import { showStatistics } from "./showStatistics.js";

// Positive application flow

console.log("\n\x1b[1;32mPositive application flow\x1b[0m")

addTasks("Learn Arrays", "medium");
addTasks("Learn Functions", "low");
addTasks("Learn JavaScript");
addTasks("Enjoy Javascript!");
addTasks("Learn OOP")
sortByName();
console.log('\nTASKS:\n');
showTasks();
markCompleted(3);
removeTask(1);
console.log(`\nTotal tasks: ${countTasks()}`);
console.log (`\nCompleted tasks: ${countCompletedTasks()}`)
findTask("Loops");
findTask("javascript");
sortByPriority();
showStatistics();
console.log(`\nEXPORT TASKS:\n\n ${exportTasks()}`);


// Validation Rules

console.log("\n\x1b[1;31mValidation Rules\x1b[0m");

addTasks('');  
addTasks(' ');
removeTask(999);
markCompleted(105)
findTask("Have some coffee");

console.log()