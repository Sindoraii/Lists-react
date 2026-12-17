import {TaskListDataBus} from "../../store/TaskListDataBus";
import {TaskListEmptyView} from "../../../common/TaskListEmptyView";
import {TasksFilter} from "./components/TasksFilter";
import {useContextWrapper} from "../../../common/hooks/useContextWrapper";

export const TaskListVM = () => {
    const tasks = useContextWrapper(TaskListDataBus);

    if (Array.isArray(tasks) && !tasks.length) {
        return <TaskListEmptyView/>
    }

    return (
        <TasksFilter tasks={tasks}/>
    )
}
