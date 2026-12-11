import React from "react";
import {TaskListItem} from "./components/TaskListItem";
import {calculateDeadline} from "./utils/calculateDeadline";
import type {TaskListItemPropsType} from "./types";
import {TaskListItemOverdue} from "./components/TaskListItemOverdue";

export const TaskListItemVM: React.FC<TaskListItemPropsType> = (props) => {
    const {task} = props;
    const isOverdue = calculateDeadline(task.deadlineDate);

    if (isOverdue) return <TaskListItemOverdue task={task}/>

    return <TaskListItem task={task}/>
}
