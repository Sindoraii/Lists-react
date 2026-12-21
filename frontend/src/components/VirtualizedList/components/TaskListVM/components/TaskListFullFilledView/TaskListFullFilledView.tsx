import type {Task} from "../../../../../../data/types";
import {TaskListScrollWrapper} from "./components/TaskListScrollWrapper";
import {useState} from "react";
import {ObservedTaskList} from "./components/ObserverdTaskList";
import type {RefType} from "../../../../../common/types";
import {ActionBar} from "./components/ActionBar";
import type {controlsHandlerType, ControlsType} from "./types";

type TaskListFullFilledViewPropsType = {
    tasks: Task[] | []
}

export const TaskListFullFilledView = (props: TaskListFullFilledViewPropsType) => {
    const {tasks} = props;
    const firstTasks = tasks.slice(0, 9); // start, end for listHandler func
    const [root, setRoot] = useState<RefType>(null);
    const [controls, setControls] = useState<ControlsType>({
        toTopButton: false,
        toBackButton: false
    });
    const getElem = (elem: RefType) => {
        if (!elem) return;
        setRoot(elem)
    }

    const controlsHandler:controlsHandlerType = (newControls) => {
        setControls((prevState) => {
            return {
                ...prevState,
                ...newControls
            }
        })
    }

    return (
        <>
            <TaskListScrollWrapper getElem={getElem}>
                <ObservedTaskList
                    slidingWindow={firstTasks}
                    root={root}
                    controlsHandler={controlsHandler}
                />
            </TaskListScrollWrapper>
            <ActionBar controls={controls}/>
        </>
    )
}
