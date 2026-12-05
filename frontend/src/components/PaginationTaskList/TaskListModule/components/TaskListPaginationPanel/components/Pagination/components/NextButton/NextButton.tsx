import React, {useContext} from "react";
import {PaginationBus} from "../../../../store";
import NavigateNextRoundedIcon from '@mui/icons-material/NavigateNextRounded';
import styles from "./NextButton.module.css";
export const NextButton:React.FC = () => {
    const {pagination, handlers} = useContext(PaginationBus);

    return (
        <button
            className={styles.button}
            disabled={pagination.currentPage === pagination.amountPages}
            onClick={() => handlers.onChangeCurrentPage(++pagination.currentPage)}
        >
            Next
            <NavigateNextRoundedIcon />
        </button>
    )
}
