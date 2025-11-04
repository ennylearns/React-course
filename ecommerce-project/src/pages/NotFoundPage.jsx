import Header from "../components/Header";
import './NotFoundPage.css'


function NotFoundPage() {
    return (
        <>
            <Header />
            <h1 className="not-found-message">Page Not Found</h1>
        </>
    );
}

export default NotFoundPage;