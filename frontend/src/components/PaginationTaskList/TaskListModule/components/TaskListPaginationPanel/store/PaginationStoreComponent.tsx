import {useReducer} from "react";
import {PaginationBus} from "./PaginationBus";
import {calcAmountPages} from "./utils/calcAmountPages";
import {OPTIONS} from "../components/TaskPerPage/TaskPerPage";

const INITIAL_CURRENT_PAGE = 1;

export const PaginationStoreComponent = (props) => {
    const {children, amountTasks} = props;

    const initialPaginationArg = {
        taskPerPage: OPTIONS[0],
        currentPage: INITIAL_CURRENT_PAGE,
        amountTasks: amountTasks,
    }
    const [pagination, dispatch] = useReducer(paginationReducer, initialPaginationArg, (arg) => {
        return {
            ...arg,
            amountPages: calcAmountPages(amountTasks, initialPaginationArg.taskPerPage)
        }
    })

    function paginationReducer(state, action) {
        switch (action.type) {
            case "CHANGE_TASK_PER_PAGE":
                return {
                    ...state,
                    currentPage: INITIAL_CURRENT_PAGE,
                    amountPages: calcAmountPages(state.amountTasks, action.newTaskPerPage),
                    taskPerPage: action.newTaskPerPage
                }
            case "CHANGE_CURRENT_PAGE": {
                return {
                    ...state,
                    currentPage: action.newCurrentPage
                }
            }
        }
    }

    function onChangeTaskPerPageHandler(newTaskPerPage) {
        dispatch({
            type: "CHANGE_TASK_PER_PAGE",
            newTaskPerPage: newTaskPerPage
        })
    }

    function onChangeCurrentPageHandler(newCurrentPage) {
        dispatch({
            type: "CHANGE_CURRENT_PAGE",
            newCurrentPage: newCurrentPage
        })
    }

    const handlers = {
        onChangeTaskPerPage: onChangeTaskPerPageHandler,
        onChangeCurrentPage: onChangeCurrentPageHandler
    }

    const ctx = {
        pagination: pagination,
        handlers: handlers
    }

    return (
        <PaginationBus value={ctx}>
            {children}
        </PaginationBus>
    )

}
