export const calcAmountPages = (amountTask,taskPerPage) => {
    if(typeof amountTask === 'number' && typeof taskPerPage === 'number') {
        return Math.ceil(amountTask/taskPerPage)
    } else {
        console.error('calcAmountPages: types are invalid');
    }
}
