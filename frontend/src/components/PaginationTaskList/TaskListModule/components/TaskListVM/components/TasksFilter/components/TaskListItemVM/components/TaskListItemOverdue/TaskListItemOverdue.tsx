import React from "react";
import styles from "./TaskListItemOverdue.module.css";
import type {TaskListItemPropsType} from "../../types";
import {getDescriptionSize} from "../commons/utils/getDescriptionSize";

export const TaskListItemOverdue: React.FC<TaskListItemPropsType> = (props) => {
    const {task} = props;

    return (
        <li className={styles.row}>
            <article className={styles.content}>
                <div className={styles.firstSlot}>
                    <header className={`${styles.textWrapper}`}>
                        <h4 className={styles.title}>
                            {task.title}
                        </h4>
                        <p className={styles.description}>
                            {getDescriptionSize(task.description)}
                        </p>
                    </header>

                    <dl>
                        <dt>Assignee</dt>
                        <dd className={styles.userName}>
                            {task.assignee.name}
                        </dd>
                        <dd className={styles.id}>
                            {`ID: ${task.assignee.id}`}
                        </dd>
                    </dl>
                </div>

                <dl className={styles.dateWrapper}>
                    <div>
                        <dt>Created Date</dt>
                        <dd>
                            <time className={styles.date}
                                  dateTime={task.createTime}
                            >
                                {task.createTime}
                            </time>
                        </dd>
                    </div>

                    <div>
                        <dt>Due Date</dt>
                        <dd>
                            <time className={styles.date}
                                  dateTime={task.deadlineDate}
                            >
                                {task.deadlineDate}
                            </time>
                        </dd>
                    </div>
                </dl>
                <footer className={styles.id}>
                    <small>Task ID: {task.id}</small>
                </footer>
            </article>
        </li>
    )
}
