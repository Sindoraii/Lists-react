import React from "react";
import styles from "./CurrentPageButtonView.module.css";

export const CurrentPageButtonView: React.FC = (props) => {
    const {value} = props;

    return (
        <button className={styles.currentButton}>
            {value}
        </button>
    )
}
