import style from "./TaskListScrollWrapper.module.css"
import type {ReactNode, Ref} from "react";

type TaskListScrollWrapperProps = {
    children: ReactNode;
    ref: Ref<HTMLDivElement>;
};
export const TaskListScrollWrapper = (props:TaskListScrollWrapperProps) => {
const {children, ref} = props;

    return (
        <div className={style.scrollWrapper} ref={ref}>
            {children}
        </div>
    )
}
