import React from "react";
import styles from "./TaskListHeader.module.css";
import {formatDate} from "../../../data/localTasksListSource";

export const TaskListHeader: React.FC = () => {
    const todayDataObj = new Date();

    return (
        <header className={styles.header}>
            <div className={styles.titleContainer}>
                <h2>Recent tasks</h2>
                <h3>Monitor your tasks here</h3>
            </div>
            <dl className={styles.todayDate}>
                <dt>Today</dt>
                <dd>
                    <time dateTime={formatDate(todayDataObj)}>
                        {formatDate(todayDataObj)}
                    </time>
                </dd>
            </dl>
        </header>
    )
}
