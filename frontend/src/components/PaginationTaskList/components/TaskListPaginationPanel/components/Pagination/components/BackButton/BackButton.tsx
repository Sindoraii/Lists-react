import React, {useContext} from "react";
import {PaginationBus} from "../../../../store";
import styles from "./BackButton.module.css"
import NavigateBeforeRoundedIcon from '@mui/icons-material/NavigateBeforeRounded';
export const BackButton: React.FC = () => {
    const {pagination, handlers} = useContext(PaginationBus);

    return (
        <button
            className={styles.button}
            disabled={pagination.currentPage === 1}
            onClick={() => handlers.onChangeCurrentPage(--pagination.currentPage)}
        >
            <NavigateBeforeRoundedIcon />
            Back
        </button>
    )
}
