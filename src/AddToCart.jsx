import { useSelector } from "react-redux";
import { Link } from "react-router";

const AddToCart = () => {

    // const cartSelector = useSelector((state) => state.cart.value)
    const cartSelector = useSelector((state) => state.cart.items)
    // console.log(cartSelector)

    return <div className="cart">
        <Link to="/cartItem">
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{cartSelector.length ? cartSelector.length : 0}</span>

        </Link>
    </div>
}

export default AddToCart;