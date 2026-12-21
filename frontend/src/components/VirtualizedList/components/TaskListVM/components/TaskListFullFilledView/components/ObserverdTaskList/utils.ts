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

    return  new IntersectionObserver(callback, {root:root});
}


export const observeLastTask = (root: RefType) => {
    const callback = (entries: IntersectionObserverEntry[]) => {
        if (entries[0].isIntersecting) {
            console.log('NEEED to load next')
        }
    }

    return  new IntersectionObserver(callback, {root: root});
}
