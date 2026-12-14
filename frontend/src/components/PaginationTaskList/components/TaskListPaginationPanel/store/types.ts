import React from "react";

export type PaginationStoreComponentPropsType = {
    children: React.ReactNode,
    amountTasks: number
}

export type PaginationStoreStateType = {
    taskPerPage: number,
    currentPage: number,
    amountTasks: number,
    amountPages: number,
}

export type PaginationActionTypes = |
    { type: "CHANGE_TASK_PER_PAGE", newTaskPerPage: number } |
    { type: "CHANGE_CURRENT_PAGE", newCurrentPage: number }

export type PaginationCtx = {
    pagination: PaginationStoreStateType,
    handlers: {
        onChangeTaskPerPage: (newTaskPerPage: number) => void,
        onChangeCurrentPage: (newCurrentPage: number) => void
    }
}
