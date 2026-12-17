import type {Task} from "../../../../../../data/types";

type TaskListFullFilledViewPropsType = {
    tasks: Task[] | []
}
export const TaskListFullFilledView = (props: TaskListFullFilledViewPropsType) => {
    const {tasks} = props;
    const firstTasks = tasks.slice(0,6);
    console.log('firstTasks',firstTasks);

    return <h2>full filed</h2>
}