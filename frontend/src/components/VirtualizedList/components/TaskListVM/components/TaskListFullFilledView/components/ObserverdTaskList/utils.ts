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


export const observeLastTask = (root: RefType,slidingWindowHandler: () => void) => {
    const callback = (entries: IntersectionObserverEntry[], observer:IntersectionObserver) => {
        if (entries[0].isIntersecting) {
            slidingWindowHandler();
            observer.disconnect();
        }
    }

    return  new IntersectionObserver(callback, {root: root});
}
