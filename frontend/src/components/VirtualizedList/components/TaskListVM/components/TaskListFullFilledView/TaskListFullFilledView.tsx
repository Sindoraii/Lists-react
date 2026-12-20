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
    let firstRender = true;

    const [options, setOptions] = useState({
        root: null,
        threshold: 0
    })

    const observeFirstItem = (entries: IntersectionObserverEntry[]) => {
        if (!firstRender) {
            if (!entries[0].isIntersecting) {
                console.log('first is hidden')
            }
        } else {
            firstRender = false
        }
    }

    // todo: refactor
    const observeFirstTask = new IntersectionObserver(observeFirstItem, options);

    useEffect(() => {
        setOptions((prevState) => {
            return {...prevState, root: rootContainer.current}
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
