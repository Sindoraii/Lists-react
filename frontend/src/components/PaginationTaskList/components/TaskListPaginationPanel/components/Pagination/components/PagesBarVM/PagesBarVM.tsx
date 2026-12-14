import {PaginationBus} from "../../../../store";
import {calcPaginationView} from "./utils/calcPaginationView";
import {PageButtonVM} from "./components/PageButtonVM";
import styles from "./PagesBarVM.module.css";
import {DotsView} from "./components/DotsView";
import {useContextWrapper} from "../../../../../../../common/hooks/useContextWrapper";

export const PagesBarVM = () => {
    const {pagination} = useContextWrapper(PaginationBus);
    const paginationElements = calcPaginationView(pagination.currentPage, pagination.amountPages)

    return (
        <div className={styles.container}>
            {paginationElements.map((item) => {
                if (item.page !== 0) {
                    return <PageButtonVM
                        key={item.id}
                        page={item}
                        currentPage={pagination.currentPage}
                    />
                }
                return <DotsView key={item.id}/>
            })}
        </div>
    )
}
