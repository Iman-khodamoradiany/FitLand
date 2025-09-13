// import { configureStore } from "@reduxjs/toolkit";
// import ProductsSlice from '../core/features/FilterProducts'
// import ideaReducer from "../core/features/ideaSlice/";
//  import cartSlice from "../core/features/CartSlice"
// export const store = configureStore({
//     reducer: {
//         Products: ProductsSlice,
//          idea: ideaReducer,
//          cart: cartSlice,

//     }
// })


import { configureStore } from "@reduxjs/toolkit";
import ProductsSlice from '../core/features/FilterProducts'
import ideaReducer from "../core/features/ideaSlice/";
import cartReducer from "../core/features/CartSlice"

export const store = configureStore({
    reducer: {
        Products: ProductsSlice,
        idea: ideaReducer,
        cart: cartReducer,
    }
});