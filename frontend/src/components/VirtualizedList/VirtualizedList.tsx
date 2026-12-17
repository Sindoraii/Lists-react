import createTasksList from "../../data/localTasksListSource";
import {TaskListHeader} from "../common/TaskListHeader";
import {TaskListVM} from "./components/TaskListVM";

// stub data for tasks
const TASKS = createTasksList(10000);
export const VirtualizedList = () => {

    return (
        <>
            <TaskListHeader/>
            <TaskListVM tasks={TASKS}/>
        </>
    )
}
