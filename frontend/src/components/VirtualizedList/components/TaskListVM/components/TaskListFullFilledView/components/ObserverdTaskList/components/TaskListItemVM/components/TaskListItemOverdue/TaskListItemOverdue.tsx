import styles from "./TaskListItemOverdue.module.css";
import type {TaskListItemPropsType} from "../../types";
import {getDescriptionSize} from "../commons/utils/getDescriptionSize";
import {useEffect, useRef} from "react";

export const TaskListItemOverdue = (props:TaskListItemPropsType) => {
    const {task, observer} = props;
    const elem = useRef(null);
    // console.log('OBSERVER overdue',observer ? observer: "drfsd")

    useEffect(() => {
        if(observer) {
            observer.observe(elem.current)
        }
        return () => {
            observer?.disconnect();
        }
    },[])

    return (
        <li className={styles.row} ref={elem}>
            <article className={styles.content}>
                <div className={styles.firstSlot}>
                    <header className={`${styles.textWrapper}`}>
                        <h4 className={styles.title}>
                            {task.title}
                        </h4>
                        <p className={styles.description}>
                            {task.description && getDescriptionSize(task.description)}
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
