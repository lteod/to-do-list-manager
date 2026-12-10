import { tasks } from "./tasks.js";

export function sortByPriority() {
    const priorityOrder = {
        high: 1,
        medium: 2,
        low: 3
      };
      
      tasks.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
}