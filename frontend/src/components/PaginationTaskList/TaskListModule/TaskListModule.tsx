import React from "react";
import {TaskListDataBus} from "./store/TaskListDataBus";
import {TaskListHeader} from "./components/TaskListHeader";
import styles from "./TaskListModule.module.css";
import {TaskListVM} from "./components/TaskListVM";
import {TaskListPaginationPanel} from "./components/TaskListPaginationPanel";
import {PaginationStoreComponent} from "./components/TaskListPaginationPanel/store/PaginationStoreComponent";
import createTasksList from "../../../data/localTasksListSource";

const TASKS = createTasksList(10000);

export const TaskListModule: React.FC = () => {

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
