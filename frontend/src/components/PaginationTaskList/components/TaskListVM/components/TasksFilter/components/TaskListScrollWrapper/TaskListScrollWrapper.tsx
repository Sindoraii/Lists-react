import type {PropsWithChildren} from "react";
import style from "./TaskListScrollWrapper.module.css"

export const TaskListScrollWrapper = (props:PropsWithChildren) => {
const {children} = props;

    return (
        <div className={style.scrollWrapper}>
            {children}
        </div>
    )
}
