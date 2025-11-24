import { useSelector } from "react-redux";
import AddToCart from "./AddToCart";
import { Link } from "react-router";

export default function Header() {

    return (
        <header className="header">
            <div className="logo">MyShop</div>

            <nav className="nav">
                {/* <a href="/">Home</a>
                <a href="/cartItem">Products</a>
                <a href="#">About</a>
                <a href="#">Contact</a> */}
                <Link to="/">Home</Link>
                <Link to="/cartItem">Cart</Link>
            </nav>
            <AddToCart />

        </header>

    )
}