import React from "react";
import {PaginationBus} from "../../../../../../../../store";
import styles from "./PageButtonView.module.css";
import {useContextWrapper} from "../../../../../../../../../../../common/hooks/useContextWrapper";

export const PageButtonView = (props) => {
    const {value} = props;
    const {handlers} = useContextWrapper(PaginationBus);

    return (
        <button
            className={styles.button}
            onClick={() => handlers.onChangeCurrentPage(value)}>
            {value}
        </button>
    )
}
