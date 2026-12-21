import styles from "./ActionBar.module.css";
import type {ControlsType} from "../../TaskListFullFilledView";

export type ActionBarPropsType = {
    controls: ControlsType
}
export const ActionBar = (props:ActionBarPropsType) => {
    const {controls} = props;

    if(controls.toBackButton || controls.toTopButton) {
        return (
            <article className={styles.actions}>
                {controls.toTopButton && <button>TO TOP</button>}
                {controls.toBackButton && <button>TO BACK</button>}
            </article>
        )
    }

    return null;
}