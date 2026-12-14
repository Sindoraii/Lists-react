import {TaskListDataBus} from "./store/TaskListDataBus";
import {TaskListHeader} from "../common/TaskListHeader";
import {TaskListVM} from "./components/TaskListVM";
import {TaskListPaginationPanel} from "./components/TaskListPaginationPanel";
import {PaginationStoreComponent} from "./components/TaskListPaginationPanel/store/PaginationStoreComponent";
import createTasksList from "../../data/localTasksListSource";
import styles from "./PaginationTaskList.module.css";

// stub data for tasks
const TASKS = createTasksList(10000);

export const PaginationTaskList = () => {

    return (
        <TaskListDataBus value={TASKS}>
            <PaginationStoreComponent amountTasks={TASKS.length}>
                <section className={styles.container}>
                    <TaskListHeader/>
                    <TaskListVM/>
                    <TaskListPaginationPanel/>
                </section>
            </PaginationStoreComponent>
        </TaskListDataBus>
    )
}
