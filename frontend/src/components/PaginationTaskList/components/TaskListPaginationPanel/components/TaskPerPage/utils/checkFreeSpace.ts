export const checkFreeSpace = (ref, amountOptions) => {
    const listHeight = (amountOptions + 1) * ref.offsetHeight;
    const screen = document.documentElement.clientHeight;

    if (screen > (listHeight + ref.offsetTop)) {
        return "down"
    } else {
        return 'up'
    }
}
