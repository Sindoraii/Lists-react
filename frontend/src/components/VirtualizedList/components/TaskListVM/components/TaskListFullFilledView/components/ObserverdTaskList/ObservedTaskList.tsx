import {TaskListItemVM} from "./components/TaskListItemVM";
import styles from "./ObservedTaskList.module.css";
import {observeFirstTask} from "./utils";
import type {Task} from "../../../../../../../../data/types";

type ObservedTaskListPropsType = {
    slidingWindow: Task[],
    root: Document | Element | null
}
export const ObservedTaskList = (props:ObservedTaskListPropsType) => {
    const {slidingWindow, root} = props;
    const firstTaskObserver = observeFirstTask(root);

    if (root) {
        return (
            <ul className={styles.taskList}>
                {slidingWindow.map((task, index) => {
                    if (index === 0) {
                        return <TaskListItemVM task={task} key={task.id} observer={firstTaskObserver}/>
                    }
                    return <TaskListItemVM task={task} key={task.id}/>
                })}
            </ul>
        )
    }

    return null;
}
