import React, {useContext} from "react";
import {PaginationBus} from "../../../../../../store";
import {UnselectedOptionView} from "./components/UnselectedOptionView";
import type {SelectOptionVMPropsType} from "./types";
import {SelectedOptionView} from "./components/SelectedOptionView";

export const SelectOptionVM: React.FC<SelectOptionVMPropsType> = (props) => {
const {value} = props;
const {pagination,handlers} = useContext(PaginationBus);


    if(value === pagination.taskPerPage) {
        return <SelectedOptionView value={value}/>
    }

    return <UnselectedOptionView value={value} setTaskPerPage={handlers.onChangeTaskPerPage}/>
}