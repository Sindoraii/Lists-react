import {GoToPageInput} from "./components/GoToPageInput";
import {PaginationBus} from "../../store";
import styles from "./GoToPage.module.css";
import {useContextWrapper} from "../../../../../common/hooks/useContextWrapper";

export const GoToPage = () => {
    const {pagination, handlers} = useContextWrapper(PaginationBus);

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
