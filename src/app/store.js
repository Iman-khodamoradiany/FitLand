

import { configureStore } from "@reduxjs/toolkit";
import ProductsSlice from '../core/features/FilterProducts'
import ideaReducer from "../core/features/ideaSlice/";
import cartReducer from "../core/features/CartSlice"

import UserLogin from '../core/features/UserLogin'
export const store = configureStore({
    reducer: {
        Products: ProductsSlice,
        idea: ideaReducer,
        cart: cartReducer,
        Users: UserLogin
    }
});