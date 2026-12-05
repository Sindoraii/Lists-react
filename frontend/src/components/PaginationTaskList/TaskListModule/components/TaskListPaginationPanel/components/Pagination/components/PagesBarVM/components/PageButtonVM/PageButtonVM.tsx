import React from "react";
import {CurrentPageButtonView} from "./components/CurrentPageButtonView";
import {PageButtonView} from "./components/PageButtonView";

export const PageButtonVM: React.FC = (props) => {
    const {page, currentPage} = props;

    if(page.page === currentPage) {
        return <CurrentPageButtonView  value={page.page}/>
    }

    return (
        <PageButtonView value={page.page}/>
    )
}