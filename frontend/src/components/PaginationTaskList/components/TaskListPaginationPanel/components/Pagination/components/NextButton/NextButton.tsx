import {PaginationBus} from "../../../../store";
import NavigateNextRoundedIcon from '@mui/icons-material/NavigateNextRounded';
import styles from "./NextButton.module.css";
import {useContextWrapper} from "../../../../../../../common/hooks/useContextWrapper";
export const NextButton = () => {
    const {pagination, handlers} = useContextWrapper(PaginationBus);

    return (
        <button
            className={styles.button}
            disabled={pagination.currentPage === pagination.amountPages}
            onClick={() => handlers.onChangeCurrentPage(pagination.currentPage + 1)}
        >
            Next
            <NavigateNextRoundedIcon />
        </button>
    )
}
