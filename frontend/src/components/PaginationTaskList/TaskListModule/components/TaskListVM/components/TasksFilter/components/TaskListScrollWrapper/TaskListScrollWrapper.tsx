import React from "react";
import type {PropsWithChildren} from "react";
import style from "./TaskListScrollWrapper.module.css"

export const TaskListScrollWrapper: React.FC<PropsWithChildren> = ({children}) => {

    return (
        <div className={style.scrollWrapper}>
            {children}
        </div>
    )
}
