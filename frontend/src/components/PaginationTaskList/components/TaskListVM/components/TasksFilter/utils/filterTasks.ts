import type {Task} from "../../../../../../../data/types";

export function filterTasksToCurrentPage(tasks:Task[],currentPage:number,taskPerPage:number) {
    const firstIndex = taskPerPage * (currentPage - 1);
    const lastIndex = taskPerPage * currentPage;
    return tasks.slice(firstIndex,lastIndex);
}
