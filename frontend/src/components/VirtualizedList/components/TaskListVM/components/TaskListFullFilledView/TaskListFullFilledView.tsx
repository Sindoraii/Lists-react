import type {Task} from "../../../../../../data/types";
import {TaskListItemVM} from "./components/TaskListItemVM";
import {TaskListScrollWrapper} from "./components/TaskListScrollWrapper";
import styles from "./TaskListFullFiled.module.css";
import {useEffect, useRef, useState} from "react";

type TaskListFullFilledViewPropsType = {
    tasks: Task[] | []
}
export const TaskListFullFilledView = (props: TaskListFullFilledViewPropsType) => {
    const {tasks} = props;
    const rootContainer = useRef(null);
    const firstTasks = tasks.slice(0, 9); // start, end for listHandler func

    const [options, setOptions] = useState({
        root: null,
        threshold: 0
    })

    // todo: unsub and refactor
    const callback = (entries, observer) => {
        if(entries[0].intersectionRatio === 0) {
            console.log('first is hidden')
        } else {
            // observer.unobserve(entries[0].target)
            // console.log('first is not observered')
        }
    }
    const observeFirstTask = new IntersectionObserver(callback, options);


    useEffect(() => {
        setOptions((prevState) => {
            return {...prevState,root: rootContainer.current}
        })
    }, [])

    return (
        <TaskListScrollWrapper ref={rootContainer}>
            {/*// todo: create ObserverTaskList component*/}
            {options.root && (<ul className={styles.taskList}>
                {firstTasks.map((task, index) => {
                    if (index === 0) {
                        return <TaskListItemVM task={task} key={task.id} observer={observeFirstTask}/>
                    }
                    return <TaskListItemVM task={task} key={task.id}/>
                })}
            </ul>)
            }
        </TaskListScrollWrapper>
    )
}
