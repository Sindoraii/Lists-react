import type {PaginationCtx} from "../../../../store/types";

export type GoToPageInputPropsType = {
    currentPage: number,
    amountPages: number,
    setCurrentPage: PaginationCtx["handlers"]["onChangeCurrentPage"]
}