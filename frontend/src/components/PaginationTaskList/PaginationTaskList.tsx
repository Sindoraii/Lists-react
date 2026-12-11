import React from "react";
import {TaskListDataBus} from "./store/TaskListDataBus";
import {TaskListHeader} from "../common/TaskListHeader";
import {TaskListVM} from "./components/TaskListVM";
import {TaskListPaginationPanel} from "./components/TaskListPaginationPanel";
import {PaginationStoreComponent} from "./components/TaskListPaginationPanel/store/PaginationStoreComponent";
import createTasksList from "../../data/localTasksListSource";
import styles from "./PaginationTaskList.module.css";

//todo: change location for virtual list and pagination list at the same time
const TASKS = createTasksList(10000);

export const PaginationTaskList: React.FC = () => {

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
