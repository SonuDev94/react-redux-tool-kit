import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./redux/slice";
import { useEffect } from "react";
import { fetchProduct } from './redux/productSlice'

const Products = () => {

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchProduct())
    }, [])

    const pSelector = useSelector((state) => state.products.items)
    // console.log(pSelector)

    const cartSelector = useSelector((state) => state.cart.items)

    return <div className="grid">
        {
            pSelector.length && pSelector.map((prodct, index) => <div key={index} className="card">
                <img src={prodct.thumbnail} alt="" />
                <div className="content">
                    <div className="title">{prodct.title}</div>
                    <div className="brand">{prodct.brand}</div>
                    <div className="p-price">{prodct.price}</div>
                    <div className="rating">{prodct.rating}</div>
                    {
                        cartSelector?.find((cartItem, index) => cartItem.id === prodct.id) ?
                            <button onClick={()=>{dispatch(removeItem(prodct))}} className="btn remove-btn">Remove</button>
                            :
                            <button onClick={() => { dispatch(addItem(prodct)) }} className="btn">Add to Cart</button>
                    }
                </div>
            </div>)
        }
    </div>

}

export default Products;