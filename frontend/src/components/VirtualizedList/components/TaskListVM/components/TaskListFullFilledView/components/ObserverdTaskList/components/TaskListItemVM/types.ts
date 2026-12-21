import type {Task} from "../../../../../../../../../../data/types";
import type {RefType} from "../../../../../../../../../common/types";

export type TaskListItemPropsType = {
    task: Task,
    observer?: any;
    ref?: RefType
}
