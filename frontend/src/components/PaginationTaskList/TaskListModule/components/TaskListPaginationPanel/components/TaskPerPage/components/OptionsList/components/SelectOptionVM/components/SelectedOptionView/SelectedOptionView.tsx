import React from "react";
import type {SelectedOptionViewPropsType} from "./types";
import styles from "./SelectedOptionView.module.css";

export const SelectedOptionView: React.FC<SelectedOptionViewPropsType> = (props) => {
    const {value} = props;

    return (
        <li className={styles.item}>
            {value}
        </li>
    )
}