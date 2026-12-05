import React from "react";
import {NextButton} from "./components/NextButton";
import {BackButton} from "./components/BackButton";
import {PagesBarVM} from "./components/PagesBarVM";
import styles from "./Pagination.module.css";

export const Pagination: React.FC = () => {

    return (
        <article className={styles.pagination}>
            <BackButton/>
            <PagesBarVM/>
            <NextButton/>
        </article>
    )
}
