import Header from "../components/Header";
import './NotFoundPage.css'


function NotFoundPage({ cartItems }) {
    return (
        <>
            <Header cartItems={cartItems} />
            <h1 className="not-found-message">Page Not Found</h1>
        </>
    );
}

export default NotFoundPage;