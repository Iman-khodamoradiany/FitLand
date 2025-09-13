import { configureStore } from "@reduxjs/toolkit";
import ProductsSlice from '../core/features/FilterProducts'
import UserLogin from '../core/features/UserLogin'
export const store = configureStore({
    reducer: {
        Products: ProductsSlice,
        Users: UserLogin
    }
})