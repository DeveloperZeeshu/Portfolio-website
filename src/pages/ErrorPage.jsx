import { useNavigate, useRouteError } from "react-router-dom"

export const ErrorPage = () => {
    const error = useRouteError();
    const navigate = useNavigate();
    const handleGoBack = () => {
        navigate(-1);
    }

    if (error.status === 404)
        return (
            <section className="section-error container">
                <div className="error-text">
                    <figure>
                        <img src="https://cdn.dribbble.com/users/722246/screenshots/3066818/404-page.gif" alt="Error 404" />
                    </figure>
                    <div>
                        <p>The page you were looking for couldn't be found!</p>
                        <p>... Back to previous page.</p>
                    </div>
                </div>
                <button className="btn" onClick={handleGoBack}>Go Back</button>
            </section>
        );

    return (
        <>
            <h1>The page you are looking for doesn't exists.</h1>
            <button className="btn" onClick={handleGoBack}>Go Back</button>
        </>
    )
}