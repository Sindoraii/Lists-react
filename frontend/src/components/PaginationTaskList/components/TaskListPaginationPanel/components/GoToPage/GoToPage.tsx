import React, {useContext} from "react";
import {GoToPageInput} from "./components/GoToPageInput";
import {PaginationBus} from "../../store";
import styles from "./GoToPage.module.css";

export const GoToPage = () => {
    const {pagination, handlers} = useContext(PaginationBus);

    return (
        <article className={styles.container}>
            <span>
                Go to page
            </span>
            <GoToPageInput
                key={pagination.currentPage}
                currentPage={pagination.currentPage}
                amountPages={pagination.amountPages}
                setCurrentPage={handlers.onChangeCurrentPage}
            />
            <span>
                of {pagination.amountPages}
            </span>
        </article>
    )
}
