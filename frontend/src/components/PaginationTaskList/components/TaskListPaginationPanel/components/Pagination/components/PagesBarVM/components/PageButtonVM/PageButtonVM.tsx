import {CurrentPageButtonView} from "./components/CurrentPageButtonView";
import {PageButtonView} from "./components/PageButtonView";

type PageButtonVMPropsType = {
    page: {
        page: number,
        id: number
    }
    currentPage: number
}

export const PageButtonVM = (props:PageButtonVMPropsType) => {
    const {page, currentPage} = props;

    if(page.page === currentPage) {
        return <CurrentPageButtonView  value={page.page}/>
    }

    return (
        <PageButtonView value={page.page}/>
    )
}