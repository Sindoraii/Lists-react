import {NextButton} from "./components/NextButton";
import {BackButton} from "./components/BackButton";
import {PagesBarVM} from "./components/PagesBarVM";
import styles from "./Pagination.module.css";

export const Pagination = () => {

    return (
        <article className={styles.pagination}>
            <BackButton/>
            <PagesBarVM/>
            <NextButton/>
        </article>
    )
}
