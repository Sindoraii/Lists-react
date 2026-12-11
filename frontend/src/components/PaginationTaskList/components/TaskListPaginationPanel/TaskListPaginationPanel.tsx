import React from "react";
import {TaskPerPage} from "./components/TaskPerPage";
import {Pagination} from "./components/Pagination";
import styles from "./TaskListPaginationPanel.module.css";
import {GoToPage} from "./components/GoToPage";

export const TaskListPaginationPanel: React.FC = () => {
    return (
        <section className={styles.paginationContainer}>
            <div className={styles.wrapper}>
                <Pagination/>
                <GoToPage/>
            </div>
            <TaskPerPage/>
        </section>

    )
}
