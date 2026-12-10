import { tasks } from "./tasks.js";

export function sortByName() {
    tasks.sort((a, b) => a.title.localeCompare(b.title));
}