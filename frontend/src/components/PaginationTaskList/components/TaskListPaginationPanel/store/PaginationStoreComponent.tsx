import {useReducer} from "react";
import {PaginationBus} from "./PaginationBus";
import {OPTIONS} from "../components/TaskPerPage/TaskPerPage";
import type {PaginationStoreComponentPropsType} from "./types";
import type {PaginationActionTypes, PaginationStoreStateType} from "./types";
import type {PaginationCtx} from "./types";

const INITIAL_CURRENT_PAGE = 1;

export const PaginationStoreComponent = (props:PaginationStoreComponentPropsType) => {
    const {children, amountTasks} = props;

    const initialPaginationArg = {
        taskPerPage: OPTIONS[0],
        currentPage: INITIAL_CURRENT_PAGE,
        amountTasks: amountTasks,
    }
    const [pagination, dispatch] = useReducer(paginationReducer, initialPaginationArg, (arg) => {
        return {
            ...arg,
            amountPages: Math.ceil(amountTasks / initialPaginationArg.taskPerPage)
        }
    })

    function paginationReducer(state:PaginationStoreStateType, action:PaginationActionTypes) {
        switch (action.type) {
            case "CHANGE_TASK_PER_PAGE":
                return {
                    ...state,
                    currentPage: INITIAL_CURRENT_PAGE,
                    amountPages: Math.ceil(state.amountTasks / action.newTaskPerPage),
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

    function onChangeTaskPerPageHandler(newTaskPerPage:number) {
        dispatch({
            type: "CHANGE_TASK_PER_PAGE",
            newTaskPerPage: newTaskPerPage
        })
    }

    function onChangeCurrentPageHandler(newCurrentPage:number) {
        dispatch({
            type: "CHANGE_CURRENT_PAGE",
            newCurrentPage: newCurrentPage
        })
    }

    const handlers = {
        onChangeTaskPerPage: onChangeTaskPerPageHandler,
        onChangeCurrentPage: onChangeCurrentPageHandler
    }

    const ctx:PaginationCtx = {
        pagination: pagination,
        handlers: handlers
    }

        return (
            <PaginationBus value={ctx}>
                {children}
            </PaginationBus>
        )
}
