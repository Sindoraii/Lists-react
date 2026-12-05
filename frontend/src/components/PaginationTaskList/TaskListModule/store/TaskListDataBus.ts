import {createContext} from "react";
import type {Task} from "../../../../data/types";

export const TaskListDataBus = createContext<Task[] | []>([]);
