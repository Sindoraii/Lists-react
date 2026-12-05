import React, {useContext} from "react";
import {PaginationBus} from "../../../../../../../../store";
import styles from "./PageButtonView.module.css";

export const PageButtonView: React.FC = (props) => {
    const {value} = props;
    const {handlers} = useContext(PaginationBus);

    return (
        <button
            className={styles.button}
            onClick={() => handlers.onChangeCurrentPage(value)}>
            {value}
        </button>
    )
}
