import {SelectOptionVM} from "./components/SelectOptionVM";
import type {OptionsListPropsType} from "./types";
import styles from "./OptionsList.module.css";

export const OptionsList = (props:OptionsListPropsType) => {
    const {options, directions} = props;

    return (
        <ul className={`${styles.options} ${directions === "up" ? styles.optionsUp : styles.optionsDown}`}>
            {options.map((option, index) => {
                return <SelectOptionVM value={option} key={index}/>
            })}
        </ul>
    )
}
