import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { clearItem, removeItem } from "./redux/slice"
import { useNavigate } from "react-router"

export default function CartList() {
    const cartSelector = useSelector((state) => state.cart.items)
    const [cartItem, setCartItem] = useState(cartSelector)
    const dispatch = useDispatch()
    const navigate=useNavigate()

    useEffect(() => {
        setCartItem(cartSelector)
    }, [cartSelector])

    console.log(cartItem)
    function manageQuantity(id, q) {
        let quantity = parseInt(q) > 1 ? parseInt(q) : 1
        let tempCart = cartSelector.map((item, index) => {
            return item.id == id ? { ...item, quantity } : item
        })

        setCartItem(tempCart)

    }

    const placeOrder = () => {
        dispatch(clearItem())
        navigate("/")
    }

    return (
        <div className="cart-container">
            <div className="cart-header">
                <h2>Your Cart Items</h2>
                <span>{cartItem.length} Items</span>
            </div>
            {
                cartItem.length > 0 ? cartItem.map((item, index) => (<div key={item.id} className="cart-item">
                    <div className="item-info">
                        <img src={item.thumbnail} alt="" />
                        <div className="item-details">
                            <h4>{item.title}</h4>
                            <p>{item.brand}</p>
                        </div>

                        <div className="item-actions">
                            <div style={{ display: "flex", alignItems: "center" }}>
                                <input value={item.quantity ? item.quantity : 1} onChange={(e) => { manageQuantity(item.id, e.target.value) }} style={{ height: "40px", width: "80px", padding: "5px", fontSize: "16px" }} type="number" placeholder="Quantity" />
                                <div>
                                    <span className="price">${(item.quantity ? item.quantity * item.price : item.price).toFixed(2)}</span>
                                    <button onClick={() => { dispatch(removeItem(item)) }} className="btn">Remove</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>)) : null
            }
            <div className="cart-footer">
                Total : ${(cartItem.reduce((sum, item) => sum + (item.quantity ? item.quantity * item.price : item.price), 0)).toFixed(2)}
            </div>

            <button onClick={placeOrder} className="btn">Place Order</button>
        </div>
    )
}