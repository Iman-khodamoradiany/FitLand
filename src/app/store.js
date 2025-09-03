import { configureStore } from "@reduxjs/toolkit";
import ProductsSlice from '../core/features/FilterProducts'
export const store = configureStore({
    reducer: {
        Products: ProductsSlice
    }
})