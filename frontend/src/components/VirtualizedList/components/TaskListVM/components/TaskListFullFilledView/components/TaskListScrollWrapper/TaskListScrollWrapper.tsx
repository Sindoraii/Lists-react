import style from "./TaskListScrollWrapper.module.css"

export const TaskListScrollWrapper = (props) => {
const {children, ref} = props;

    return (
        <div className={style.scrollWrapper} ref={ref}>
            {children}
        </div>
    )
}
