import style from "./TaskListScrollWrapper.module.css"
import type {ReactNode} from "react";
import {useEffect, useRef} from "react";
import type {RefType} from "../../../../../../../common/types";

type TaskListScrollWrapperProps = {
    children: ReactNode;
    getElem: (elem: RefType) => void;
};
export const TaskListScrollWrapper = (props: TaskListScrollWrapperProps) => {
    const {children, getElem} = props;
    const ref = useRef(null);

    useEffect(() => {
        getElem(ref.current)
    }, [])

    return (
        <div className={style.scrollWrapper} ref={ref}>
            {children}
        </div>
    )
}
