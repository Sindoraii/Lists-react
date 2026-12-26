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
    console.log('tasks ', tasks)
    let startRef = useRef(START_INDEX_SLIDING_WINDOW);
    let endRef = useRef(END_INDEX_SLIDING_WINDOW);
    const [isObserved, setIsObserved] = useState(true); // flag to stop observers for scrolling to top by "toTop" button
    console.log('isObserver',isObserved)
    const [slidingWindow, setSlidingWindow] = useState<Task[]>(() => tasks.slice(START_INDEX_SLIDING_WINDOW, END_INDEX_SLIDING_WINDOW))

    const getElem = useCallback((elem: RefType) => {
        if (!elem) return;
        setRoot(elem)
    }, [])

    const toTop = () => {
        /* todo: turn on isObserved flag*/
        setIsObserved(false);

        // to avoid re-render
        if (startRef.current !== START_INDEX_SLIDING_WINDOW) {
            console.log('START REF', startRef)
            setSlidingWindow(tasks.slice(START_INDEX_SLIDING_WINDOW, END_INDEX_SLIDING_WINDOW));
            // setIsObserved(true);
        }

        root?.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        })
    }

    const slidingWindowHandler = useCallback((direction: 'down' | 'up', step: number) => {
        console.log('isObserverd into handler', isObserved)
        if(!isObserved) return;
        if (step !== Math.floor(step)) {
            console.error("slidingWindowHandler: step is not integer")
            return;
        }

        if (direction) {
            let nextStart;
            let nextEnd;

            if (direction === 'down') {
                nextStart = startRef.current + step;
                nextEnd = endRef.current + step;
                console.log('down end', nextEnd)
                if (nextEnd > tasks.length - 1) {
                    nextEnd = tasks.length;
                    nextStart = nextEnd - END_INDEX_SLIDING_WINDOW;
                }
            }

            if (direction === 'up') {
                nextStart = startRef.current - step;
                nextEnd = endRef.current - step;
                console.log('up end', nextEnd)
                if (nextStart < 0) return;
            }

            setSlidingWindow(tasks.slice(nextStart, nextEnd));
            startRef.current = nextStart;
            endRef.current = nextEnd;
        }
    }, [tasks, isObserved])

    const controlsHandler: controlsHandlerType = useCallback((newControls) => {
        setControls((prevState) => {
            return {
                ...prevState,
                ...newControls
            }
        })
    }, [])


    return (
        <>
            <TaskListScrollWrapper getElem={getElem}>
                <ObservedTaskList
                    slidingWindow={slidingWindow}
                    root={root}
                    controlsHandler={controlsHandler}
                    slidingWindowHandler={slidingWindowHandler}
                    startRef={startRef.current}
                    isObserved={isObserved}
                />
            </TaskListScrollWrapper>
            <ActionBar controls={controls} toTop={toTop}/>
        </>
    )
}
