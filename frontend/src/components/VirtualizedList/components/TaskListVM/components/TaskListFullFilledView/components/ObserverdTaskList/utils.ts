import type {RefType} from "../../../../../../../common/types";
import type {controlsHandlerType} from "../../types";

const STEP_TO_ADD_TASK_AMOUNT = 2;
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


export const observeLastTask = (root: RefType,slidingWindowHandler: (arg: 'down' | 'up', step:number) => void) => {
    const callback = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
        console.log('DOWN callback call',entries)
        if (entries[0].isIntersecting) {
            slidingWindowHandler('down',STEP_TO_ADD_TASK_AMOUNT);
        }
    }

    return  new IntersectionObserver(callback, {root: root});
}

export const observeFirstViewedTask = (root: RefType,slidingWindowHandler: (arg: 'down' | 'up', step:number) => void) => {
    const callback = (entries: IntersectionObserverEntry[], observer:IntersectionObserver) => {
        // console.log('entries[0].isIntersecting top',entries[0])
        console.log('entity firstViewed UPP' )
/* todo: need to hide again for working */
        if (entries[0].isIntersecting) {
            slidingWindowHandler('up',STEP_TO_ADD_TASK_AMOUNT);
        }
    }

    return  new IntersectionObserver(callback, {root: root});
}