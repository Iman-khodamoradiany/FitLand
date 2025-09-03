import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/GetApi";
import axios from "axios";

const initialState = {
    Loding: false,
    Products: [],
    error: ''
}

const fetchProducts = createAsyncThunk(
    'Products/GetProduct',
    async () => {
        const responsve = await api.get('/Product');
        return responsve.data
    }
)

const ProductsSlice = createSlice({
    name: "Products",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.pending, (state) => {
            state.Loding = true;

        }),
            builder.addCase(fetchProducts.fulfilled, (state, action) => {
                state.Loding = false;
                state.Products = action.payload
                localStorage.setItem('Products', JSON.stringify(action.payload))

            }),
            builder.addCase(fetchProducts.rejected, (state, action) => {
                state.Loding = false
                state.Products = []
                state.error = action.payload.message;
                
                
            })

    }
})

export default ProductsSlice.reducer
export { fetchProducts }