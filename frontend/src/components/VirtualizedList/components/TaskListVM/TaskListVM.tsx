import type {Task} from "../../../../data/types";
import {TaskListEmptyView} from "../../../common/TaskListEmptyView";
import {TaskListFullFilledView} from "./components/TaskListFullFilledView";

type TaskListVMPropsType = {
    tasks: Task[] | []
}
export const TaskListVM = (props: TaskListVMPropsType) => {
    const {tasks} = props;

    if (Array.isArray(tasks) && !tasks.length) {
        return <TaskListEmptyView/>
    }

    return <TaskListFullFilledView tasks={tasks}/>
}
