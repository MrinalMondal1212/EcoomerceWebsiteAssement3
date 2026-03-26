import { createSlice } from "@reduxjs/toolkit"
import { productslist } from "./productthunk"
import type { Product } from "../interface/Product"




const initialState : Product = {
    products : [],
    loading : false,
    error : null

}

const productslice = createSlice({
    name : "products",
    initialState,
    reducers :{},
    extraReducers : (builder)=>{
        builder
        .addCase(productslist.pending,(state)=>{
            state.loading = true
            state.error = false
        })
        .addCase(productslist.fulfilled,(state,action)=>{
            state.loading = false
            state.error = null
            state.products = action.payload
        })
        .addCase(productslist.rejected,(state,action)=>{
            state.loading = false
            state.error= action.payload
        })

    }
})

export default productslice.reducer;