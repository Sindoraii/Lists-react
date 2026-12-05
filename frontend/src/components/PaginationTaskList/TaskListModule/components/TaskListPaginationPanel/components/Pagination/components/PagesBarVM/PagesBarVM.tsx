import React, {useContext} from "react";
import {PaginationBus} from "../../../../store";
import {calcPaginationView} from "./utils/calcPaginationView";
import {PageButtonVM} from "./components/PageButtonVM";
import styles from "./PagesBarVM.module.css";
import {DotsView} from "./components/DotsView";

export const PagesBarVM: React.FC = () => {
    const {pagination} = useContext(PaginationBus);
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
