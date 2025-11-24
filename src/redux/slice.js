import { createSlice } from "@reduxjs/toolkit"

/**
 * // This code is only for count increment and decrement with value of state
const initialState = {
    value: 0
}

const addToCart = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addItem: (state) => {
            state.value += 1;
        },
        removeItem: (state) => {
            state.value > 0 ? state.value -= 1 : null;
        },
        clearItem: (state) => {
            state.value = 0;
        }


    }
})
    */

const initialState = {
    // value: 0
    items: localStorage.getItem("cart") ? JSON.parse(localStorage.getItem("cart")) : []
}

const addToCart = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addItem: (state, action) => {
            // state.value += 1;
            console.log(action.payload)
            state.items.push(action.payload)
            localStorage.setItem("cart", JSON.stringify(state.items))
        },
        removeItem: (state, action) => {
            // state.value > 0 ? state.value -= 1 : null;
            let cartData = state.items.filter(item => item.id != action.payload.id)
            state.items=cartData;
            localStorage.setItem("cart",JSON.stringify(cartData))
        },
        clearItem: (state) => {
            // state.value = 0;
            state.items=[]
            // localStorage.setItem("cart", JSON.stringify([]))
            localStorage.clear();
        }


    }
})

export const { addItem, removeItem, clearItem } = addToCart.actions;
export default addToCart.reducer;