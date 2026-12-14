import type {UnselectedOptionViewPropsType} from "./types";
import styles from "./UnselectedOptionView.module.css";

export const UnselectedOptionView = (props:UnselectedOptionViewPropsType) => {
    const {value, setTaskPerPage} = props;

    return (
        <li
            className={styles.item}
            onClick={() => setTaskPerPage(value)}>
            {value}
        </li>
    )
}
