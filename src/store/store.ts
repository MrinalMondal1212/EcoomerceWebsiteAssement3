import { configureStore } from "@reduxjs/toolkit"
import productsReducer from "../store/productslice"
import cartReducer from "../store/cart/cartSlice"
export const store = configureStore({
    reducer : {
        products : productsReducer,
        cart: cartReducer,
    },
})
