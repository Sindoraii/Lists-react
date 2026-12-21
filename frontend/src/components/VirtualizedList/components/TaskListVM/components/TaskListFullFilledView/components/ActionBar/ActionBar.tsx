import styles from "./ActionBar.module.css";
import type {ControlsType} from "../../types";
import {Button} from "../../../../../../../common/UI/Button";

export type ActionBarPropsType = {
    controls: ControlsType
}
export const ActionBar = (props:ActionBarPropsType) => {
    const {controls} = props;

    if(controls.toBackButton || controls.toTopButton) {
        return (
            <article className={styles.actions}>
                {controls.toTopButton && <Button text={"TO TOP"} onClick={() => console.log('CLICK to top')}/>}
                {controls.toBackButton && <Button text={"TO BACK"} onClick={() => console.log('CLICK to back')}/>}
            </article>
        )
    }

    return null;
}
