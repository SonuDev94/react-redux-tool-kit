import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./redux/slice";
import { useEffect } from "react";
import { fetchProduct } from './redux/productSlice'

const Product = () => {

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchProduct())
    }, [])


    return <div className="product-container">
        <div className="product-image">
            <img src="https://shop.zebronics.com/cdn/shop/files/Zeb-Thundermax-Porple-pic-1.jpg?v=1734157846&width=2000" alt="Product Image" />
        </div>

        <div className="product-details">
            <h2 className="product-title">Wireless Headphones</h2>

            <div className="rating">
                ⭐⭐⭐⭐☆ (4.2)
            </div>

            <p className="price">$79.99</p>

            <p className="description">
                Experience high-quality sound with noise cancellation,
                long battery life, and comfortable ear cushions. Perfect
                for music lovers and everyday use.
            </p>

            <button onClick={() => { dispatch(addItem()) }} className="btn">Add to Cart</button>
            <button onClick={() => { dispatch(removeItem()) }} className="btn remove-btn">Remove from Cart</button>
        </div>
    </div>

}

export default Product;