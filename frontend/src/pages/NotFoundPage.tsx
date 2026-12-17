import {useNavigate} from "react-router-dom";

export const NotFoundPage = () => {
    const navigator = useNavigate();

    return(
        <>
            <h2>404 Not Found</h2>
            <button onClick={() => {
                console.log('redirect')
                navigator("/")
            }}>
                Go to Main page
            </button>
        </>
    )
}
