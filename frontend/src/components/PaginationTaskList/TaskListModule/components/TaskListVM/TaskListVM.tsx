import React, {useContext} from "react";
import {TaskListDataBus} from "../../store/TaskListDataBus";
import {TaskListEmptyView} from "./components/TaskListEmptyView";
import {TasksFilter} from "./components/TasksFilter";

export const TaskListVM: React.FC = () => {
    const tasks = useContext(TaskListDataBus);

    if (Array.isArray(tasks) && !tasks.length) {
        return <TaskListEmptyView/>
    }

    return (
        <TasksFilter tasks={tasks}/>
    )
}
