import type {SelectedOptionViewPropsType} from "./types";
import styles from "./SelectedOptionView.module.css";

export const SelectedOptionView = (props:SelectedOptionViewPropsType) => {
    const {value} = props;

    return (
        <li className={styles.item}>
            {value}
        </li>
    )
}
