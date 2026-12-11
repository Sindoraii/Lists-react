import React from "react";
import {PaginationBus} from "../../../../store";
import styles from "./BackButton.module.css"
import NavigateBeforeRoundedIcon from '@mui/icons-material/NavigateBeforeRounded';
import {useContextWrapper} from "../../../../../../../common/hooks/useContextWrapper";
export const BackButton: React.FC = () => {
    const {pagination, handlers} = useContextWrapper(PaginationBus);

    return (
        <button
            className={styles.button}
            disabled={pagination.currentPage === 1}
            onClick={() => handlers.onChangeCurrentPage(pagination.currentPage -1)}
        >
            <NavigateBeforeRoundedIcon />
            Back
        </button>
    )
}
