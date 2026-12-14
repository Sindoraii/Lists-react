import React from "react";
import {PaginationBus} from "../../../../../../store";
import {UnselectedOptionView} from "./components/UnselectedOptionView";
import type {SelectOptionVMPropsType} from "./types";
import {SelectedOptionView} from "./components/SelectedOptionView";
import {useContextWrapper} from "../../../../../../../../../common/hooks/useContextWrapper";

export const SelectOptionVM = (props:SelectOptionVMPropsType) => {
const {value} = props;
const {pagination,handlers} = useContextWrapper(PaginationBus);


    if(value === pagination.taskPerPage) {
        return <SelectedOptionView value={value}/>
    }

    return <UnselectedOptionView value={value} setTaskPerPage={handlers.onChangeTaskPerPage}/>
}