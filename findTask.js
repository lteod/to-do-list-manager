import { tasks } from "./tasks.js";

export function findTask(search_term){
    const search_tasks = [];
    const search_lowercase = search_term.toLowerCase();
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].title.toLowerCase().includes(search_lowercase)) {
            search_tasks.push(tasks[i])
        }
    }
    if (search_tasks.length > 0) {
        console.log(`\nHere are all tasks with keyword: "${search_term}"`, search_tasks);
        return search_tasks;
    }
    else {
        console.log(`\nThere are no tasks for search term: "${search_term}"`);
    }
}