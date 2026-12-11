import type {TasksFilterPropsType} from "./types";
import {PaginationBus} from "../../../TaskListPaginationPanel/store";
import {filterTasksToCurrentPage} from "./utils/filterTasks";
import {TaskListScrollWrapper} from "./components/TaskListScrollWrapper";
import {TaskListItemVM} from "./components/TaskListItemVM";
import styles from "./TaskFilter.module.css";
import {useContextWrapper} from "../../../../../common/hooks/useContextWrapper";

export const TasksFilter = (props:TasksFilterPropsType) => {
    const {tasks} = props;
    const {pagination} = useContextWrapper(PaginationBus);
    const filletedTasks = filterTasksToCurrentPage(tasks, pagination.currentPage, pagination.taskPerPage);


    return (
        <TaskListScrollWrapper>
            <ul className={styles.taskList}>
                {filletedTasks.map((task) => <TaskListItemVM task={task} key={task.id}/>)}
            </ul>
        </TaskListScrollWrapper>
    )
}
