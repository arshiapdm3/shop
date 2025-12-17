import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <header className="navbar">
            <div className="container navbar-content">
                <h1 className="logo">فروشگاه من</h1>
                <nav>
                    <Link to="/">محصولات</Link>
                    <Link to="/cart">سبد خرید</Link>
                </nav>
            </div>
        </header>
    );
}
