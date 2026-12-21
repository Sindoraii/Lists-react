import type {Task} from "../../../../../../data/types";
import {TaskListScrollWrapper} from "./components/TaskListScrollWrapper";
import {useState} from "react";
import {ObservedTaskList} from "./components/ObserverdTaskList";
import type {RefType} from "../../../../../common/types";

type TaskListFullFilledViewPropsType = {
    tasks: Task[] | []
}
export const TaskListFullFilledView = (props: TaskListFullFilledViewPropsType) => {
    const {tasks} = props;
    const firstTasks = tasks.slice(0, 9); // start, end for listHandler func
    const [root, setRoot] = useState<RefType>(null);

    const getElem = (elem:RefType ) => {
        if (!elem) return;
        setRoot(elem)
    }

    return (
        <TaskListScrollWrapper getElem={getElem}>
            <ObservedTaskList
                slidingWindow={firstTasks}
                root={root}
            />
        </TaskListScrollWrapper>
    )
}
