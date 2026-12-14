import styles from "./CurrentPageButtonView.module.css";

type CurrentPageButtonViewPropsType = {
    value:number
}

export const CurrentPageButtonView = (props:CurrentPageButtonViewPropsType) => {
    const {value} = props;

    return (
        <button className={styles.currentButton}>
            {value}
        </button>
    )
}
