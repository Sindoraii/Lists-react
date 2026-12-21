import {TaskListItemVM} from "./components/TaskListItemVM";
import styles from "./ObservedTaskList.module.css";
import {observeFirstTask} from "./utils";
import type {Task} from "../../../../../../../../data/types";
import type {RefType} from "../../../../../../../common/types";
import type {controlsHandlerType} from "../../types";

type ObservedTaskListPropsType = {
    slidingWindow: Task[],
    root: RefType,
    controlsHandler: controlsHandlerType
}
export const ObservedTaskList = (props:ObservedTaskListPropsType) => {
    const {slidingWindow, root, controlsHandler} = props;
    const firstTaskObserver = observeFirstTask(root,controlsHandler);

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
