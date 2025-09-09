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
    reducers: {
        ViewProducts: (state, action) => {
            const AllProduct = JSON.parse(localStorage.getItem('Products'))
            console.log(AllProduct)
            state.Products = [...AllProduct].sort((a, b) => b.view - a.view)


        },
        ProductsOffer: (state, action) => {
            state.Products = state.Products.filter(item => item.Offer !== undefined)
        },
        ProductsFilterPriceMin: (state, action) => {
            const AllProducts = JSON.parse(localStorage.getItem('Products'))
            state.Products = AllProducts.filter(item => item.Price > action.payload)
        },
        ProductsFiltlerPriceMax: (state, action) => {
            const AllProducts = JSON.parse(localStorage.getItem('Products'))
            state.Products = AllProducts.filter(item => item.Price < action.payload)
        },
        ProductsFilterColor: (state, action) => {
            const AllProducts = JSON.parse(localStorage.getItem('Products'))
            state.Products = AllProducts.filter(item => item.Colors.includes(action.payload))
        },
        ProductFilterSize: (state, action) => {
            const AllProduct = JSON.parse(localStorage.getItem('Products'));
            const findProduct = AllProduct.filter(item => item.sizestring)
            console.log(findProduct)
            state.Products = findProduct.filter(item => item.sizestring.includes(action.payload))
        },
        ProductsSearch: (state , action) => {
            const AllProducts = JSON.parse(localStorage.getItem('Products'))
            console.log(action.payload)
            state.Products = AllProducts.filter(item => item.title.includes(action.payload))
            console.log(state.Products)
        },
        RemoveFilter: (state, action) => {
            state.Products = JSON.parse(localStorage.getItem('Products'))
        }
    },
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
export const {ProductsSearch, ProductsOffer, RemoveFilter, ProductsFilterPriceMin, ProductsFiltlerPriceMax, ProductsFilterColor, ProductFilterSize,
    ViewProducts
} = ProductsSlice.actions
export { fetchProducts }