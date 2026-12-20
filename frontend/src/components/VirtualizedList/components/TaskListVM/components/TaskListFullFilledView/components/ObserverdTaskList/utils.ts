export const observeFirstTask = (root: Document | Element | null) => {
    let firstRender = true;

    const callback = (entries: IntersectionObserverEntry[]) => {
        if (!firstRender) {
            if (!entries[0].isIntersecting) {
                console.log('first is hidden')
            }
        } else {
            firstRender = false
        }
    }

    const options = {
        root: root,
        threshold: 0
    }

    return  new IntersectionObserver(callback, options);
}