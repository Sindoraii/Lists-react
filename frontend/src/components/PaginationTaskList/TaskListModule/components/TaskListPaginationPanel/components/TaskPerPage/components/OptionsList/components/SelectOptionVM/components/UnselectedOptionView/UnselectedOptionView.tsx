import React from "react";
import type {UnselectedOptionViewPropsType} from "./types";
import styles from "./UnselectedOptionView.module.css";

export const UnselectedOptionView: React.FC<UnselectedOptionViewPropsType> = (props) => {
    const {value, setTaskPerPage} = props;

    return (
        <li
            className={styles.item}
            onClick={() => setTaskPerPage(value)}>
            {value}
        </li>
    )
}
