import styles from "./Button.module.css";
import type {ReactNode} from "react";

type ButtonPropsType = {
    text: string,
    onClick: () => void,
    disabled?: boolean,
    children?: ReactNode,
}

// TODO refactor Next and Back buttons at Pagination
export const Button = (props: ButtonPropsType) => {
    const {text, onClick, disabled, children} = props;

    return (
        <button
            className={styles.button}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
            {text}
        </button>
    )}
