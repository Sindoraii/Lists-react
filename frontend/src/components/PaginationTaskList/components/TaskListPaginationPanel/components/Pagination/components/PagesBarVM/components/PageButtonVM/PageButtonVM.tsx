import {CurrentPageButtonView} from "./components/CurrentPageButtonView";
import {PageButtonView} from "./components/PageButtonView";

export const PageButtonVM = (props) => {
    const {page, currentPage} = props;

    if(page.page === currentPage) {
        return <CurrentPageButtonView  value={page.page}/>
    }

    return (
        <PageButtonView value={page.page}/>
    )
}