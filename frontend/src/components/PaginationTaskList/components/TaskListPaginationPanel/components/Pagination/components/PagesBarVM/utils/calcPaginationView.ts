export const calcPaginationView = (currentPage:number, amountPages:number) => {
    const paginationView = [];

    const generateId = (number:number) => {
        return Math.random() * 0.5 + number;
    }

    for (let i = 1; i <= (amountPages > 7 ? 7 : amountPages); i++) {
        switch (i) {
            case 1:
                paginationView.push({page: i, id: generateId(i)});

                break;
            case 2:
                currentPage <= 4 ? paginationView.push({page: i, id: generateId(i)})
                    : amountPages <= 7 ? paginationView.push({page: i, id: generateId(i)})
                        : paginationView.push({page: 0, id: generateId(0) });
                break;
            case 3:
                currentPage <= 4 ? paginationView.push({page: i, id: generateId(i)})
                    : amountPages <= 7 ? paginationView.push({page: i, id: generateId(i)})
                        : (currentPage < (amountPages - 3)) ? paginationView.push({page: currentPage - 1, id: generateId(currentPage - 1)})
                            : paginationView.push({page: amountPages - 4, id: generateId(amountPages - 4)});
                break;
            case 4:
                currentPage <= 4 ? paginationView.push({page: i, id: generateId(i)}) :
                    amountPages <= 7 ? paginationView.push({page: i, id: generateId(i)})
                        : (currentPage < (amountPages - 3)) ? paginationView.push({page: currentPage, id: generateId(currentPage)})
                            : paginationView.push({page: amountPages - 3, id: generateId(amountPages - 3)});
                break;
            case 5:
                currentPage <= 4 ? paginationView.push({page: i, id: generateId(i)})
                    : amountPages <= 7 ? paginationView.push({page: i, id: generateId(i)})
                        : (currentPage < (amountPages - 3))
                            ? paginationView.push({page: currentPage + 1, id: generateId(currentPage + 1)})
                                : paginationView.push({page: amountPages - 2, id: generateId(0)});
                break;
            case 6:
                amountPages <= 7 ? paginationView.push({page: i, id: generateId(i)})
                    : currentPage < (amountPages - 3) ? paginationView.push({page: 0, id: generateId(0) })
                        : paginationView.push({page: amountPages - 1, id: generateId(amountPages)});
                break;
            case 7:
                paginationView.push({page: amountPages, id: generateId(amountPages)});
                break;
        }
    }
    return paginationView;
}
