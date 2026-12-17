import createTasksList from "../../data/localTasksListSource";
import {TaskListHeader} from "../common/TaskListHeader";
import {TaskListVM} from "./components/TaskListVM";
import styles from "./VirtualizedList.module.css";

// stub data for tasks
const TASKS = createTasksList(10000);
export const VirtualizedList = () => {

    return (
        <section className={styles.container}>
            <TaskListHeader/>
            <TaskListVM tasks={TASKS}/>
        </section>
    )
}
