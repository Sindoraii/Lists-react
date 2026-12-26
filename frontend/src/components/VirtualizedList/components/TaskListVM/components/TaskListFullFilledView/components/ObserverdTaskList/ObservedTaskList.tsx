import {TaskListItemVM} from "./components/TaskListItemVM";
import styles from "./ObservedTaskList.module.css";
import {observeFirstTask, observeFirstViewedTask, observeLastTask} from "./utils";
import type {Task} from "../../../../../../../../data/types";
import type {RefType} from "../../../../../../../common/types";
import type {controlsHandlerType} from "../../types";
import {memo, useMemo} from "react";

type ObservedTaskListPropsType = {
    slidingWindow: Task[],
    root: RefType,
    controlsHandler: controlsHandlerType,
    slidingWindowHandler: (arg: 'down' | 'up', step: number) => void,
    startRef: any
}
export const ObservedTaskList = memo(function ObservedTaskList(props: ObservedTaskListPropsType) {
    const {slidingWindow, root, controlsHandler, slidingWindowHandler, startRef} = props;
    const firstTaskObserver = useMemo(() => observeFirstTask(root, controlsHandler), [root, controlsHandler]);
    const firstViewedTaskObserver = useMemo(() => observeFirstViewedTask(root, slidingWindowHandler), [root, slidingWindowHandler]);

    const lastTaskObserver = useMemo(() => observeLastTask(root, slidingWindowHandler), [root, slidingWindowHandler]);
console.log('slidingWindow',slidingWindow)
    if (root) {
        return (
            <ul className={styles.taskList}>
                {slidingWindow.map((task, index) => {
                    if (index === 0) {
                        if (startRef === 0) {
                            // console.log('first task', task.id)
                            return <TaskListItemVM id={task.id} task={task} key={task.id} observer={firstTaskObserver}/>
                        } else {
                            console.log('first viewed task', task.id)
                            // index for starting re-render if this task was mounted
                            return <TaskListItemVM id={task.id} task={task} key={index} observer={firstViewedTaskObserver}/>
                        }
                    }

                    if (index === (slidingWindow.length - 1)) {
                        console.log('last id', task.id)
                        return <TaskListItemVM id={task.id} task={task} key={index} observer={lastTaskObserver}/>
                    }

                    return <TaskListItemVM id={task.id} task={task} key={task.id}/>
                })}
            </ul>
        )
    }

    return null;
})
