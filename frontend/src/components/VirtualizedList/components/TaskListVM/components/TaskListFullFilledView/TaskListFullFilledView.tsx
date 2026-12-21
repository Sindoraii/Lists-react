import type {Task} from "../../../../../../data/types";
import {TaskListScrollWrapper} from "./components/TaskListScrollWrapper";
import {useCallback, useRef, useState} from "react";
import {ObservedTaskList} from "./components/ObserverdTaskList";
import type {RefType} from "../../../../../common/types";
import {ActionBar} from "./components/ActionBar";
import type {controlsHandlerType, ControlsType} from "./types";

type TaskListFullFilledViewPropsType = {
    tasks: Task[] | []
}

const START_INDEX_SLIDING_WINDOW = 0;
const END_INDEX_SLIDING_WINDOW = 9;

export const TaskListFullFilledView = (props: TaskListFullFilledViewPropsType) => {
    const {tasks} = props;
    const [root, setRoot] = useState<RefType>(null);
    const [controls, setControls] = useState<ControlsType>({
        toTopButton: false,
        toBackButton: false
    });

    let startRef = useRef(START_INDEX_SLIDING_WINDOW);
    let endRef = useRef(END_INDEX_SLIDING_WINDOW);

    const [slidingWindow, setSlidingWindow] = useState<Task[]>(() => tasks.slice(START_INDEX_SLIDING_WINDOW,END_INDEX_SLIDING_WINDOW))
    const getElem = useCallback((elem: RefType) => {
        if (!elem) return;
        setRoot(elem)
    },[])

    const slidingWindowHandler = useCallback(() => {
        const nextStart = startRef.current + 1;
        const nextEnd = endRef.current + 1;

        if(nextEnd > tasks.length) return;
        setSlidingWindow(tasks.slice(nextStart, nextEnd));
        startRef.current = nextStart;
        endRef.current = nextEnd;
    },[tasks])

    const controlsHandler:controlsHandlerType = useCallback((newControls) => {
        setControls((prevState) => {
            return {
                ...prevState,
                ...newControls
            }
        })
    },[])


    return (
        <>
            <TaskListScrollWrapper getElem={getElem}>
                <ObservedTaskList
                    slidingWindow={slidingWindow}
                    root={root}
                    controlsHandler={controlsHandler}
                    slidingWindowHandler={slidingWindowHandler}
                />
            </TaskListScrollWrapper>
            <ActionBar controls={controls}/>
        </>
    )
}
