import {TaskListItem} from "./components/TaskListItem";
import {calculateDeadline} from "./utils/calculateDeadline";
import type {TaskListItemPropsType} from "./types";
import {TaskListItemOverdue} from "./components/TaskListItemOverdue";

export const TaskListItemVM = (props:TaskListItemPropsType) => {
    const {task, observer, ref} = props;
    const isOverdue = calculateDeadline(task.deadlineDate);

    // console.log('observer',observer)

    // if(observer) {
    //     if (isOverdue) {
    //         return <TaskListItemOverdue task={task} observer={observer}/>
    //     } else {
    //      return <TaskListItem task={task} observer={observer}/>
    //     }
    // }
/* todo: fix type for ids*/
    if (isOverdue) return <TaskListItemOverdue id={task.id} task={task} observer={observer} ref={ref}/>
    return <TaskListItem id={task.id} task={task} observer={observer} ref={ref}/>
}
