import { addTasks } from "./addTasks.js";
import { countCompletedTasks } from "./countCompletedTasks.js";
import { countTasks } from "./countTasks.js";
import { markCompleted } from "./markCompleted.js";
import { removeTask } from "./removeTask.js";
import { showTasks } from "./showTasks.js";
import { findTask  } from "./findTask.js";
import { exportTasks  } from "./exportTasks.js";

// Positive application flow

console.log("\n\x1b[1;32mPositive application flow\x1b[0m")

addTasks("Learn Arrays")
addTasks("Learn Functions")
addTasks("Learn JavaScript")
addTasks("Enjoy Javascript!")
console.log('\nTASKS:\n')
showTasks()
markCompleted(3)
removeTask(1);
countTasks();
countCompletedTasks();
findTask("Loops");
findTask("javascript");
console.log(`\nExport tasks:\n ${exportTasks()}`);


// Validation Rules

console.log("\n\x1b[1;31mValidation Rules\x1b[0m")

addTasks('');  
addTasks(' ');
removeTask(99);
markCompleted(105)
findTask("Have some coffee");

console.log()