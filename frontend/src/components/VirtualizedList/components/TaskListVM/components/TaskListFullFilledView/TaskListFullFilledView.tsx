import type {Task} from "../../../../../../data/types";
import {TaskListItemVM} from "./components/TaskListItemVM";
import {TaskListScrollWrapper} from "./components/TaskListScrollWrapper";
import styles from "./TaskListFullFiled.module.css";

type TaskListFullFilledViewPropsType = {
    tasks: Task[] | []
}
export const TaskListFullFilledView = (props: TaskListFullFilledViewPropsType) => {
    const {tasks} = props;
    const firstTasks = tasks.slice(0,6);

    // todo: fix scroll container
    return (
        <TaskListScrollWrapper>
            <ul className={styles.taskList}>
                {firstTasks.map((task) => <TaskListItemVM task={task} key={task.id}/>)}
            </ul>
        </TaskListScrollWrapper>
    )
}