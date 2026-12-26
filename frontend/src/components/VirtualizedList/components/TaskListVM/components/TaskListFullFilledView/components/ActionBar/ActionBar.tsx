import styles from "./ActionBar.module.css";
import type {ControlsType} from "../../types";
import {Button} from "../../../../../../../common/UI/Button";

export type ActionBarPropsType = {
    controls: ControlsType,
    toTop: () => void
}
export const ActionBar = (props:ActionBarPropsType) => {
    const {controls, toTop} = props;

    if(controls.toBackButton || controls.toTopButton) {
        return (
            <article className={styles.actions}>
                {controls.toTopButton && <Button text={"TO TOP"} onClick={toTop}/>}
                {controls.toBackButton && <Button text={"TO BACK"} onClick={() => console.log('CLICK to back')}/>}
            </article>
        )
    }

    return null;
}
