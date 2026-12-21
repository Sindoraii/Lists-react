import type {RefType} from "../../../../../../../common/types";
import type {controlsHandlerType} from "../../types";

export const observeFirstTask = (root: RefType, controlsHandler:controlsHandlerType) => {
    let firstRender = true;

    const callback = (entries: IntersectionObserverEntry[]) => {
        if (!firstRender) {
            if (!entries[0].isIntersecting) {
                controlsHandler({toTopButton: true})
            } else {
                controlsHandler({toTopButton: false})
            }
        } else {
            firstRender = false;
        }
    }

    const options = {
        root: root,
        threshold: 0
    }

    return  new IntersectionObserver(callback, options);
}
