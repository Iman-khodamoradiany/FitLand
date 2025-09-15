/* This code snippet is defining a Redux slice using the `createSlice` function from the
`@reduxjs/toolkit` package. Here's a breakdown of what each part of the code is doing: */
import { createSlice, current } from "@reduxjs/toolkit";
const cartSlice = createSlice({
    name: "cart",
    initialState: {
        cart: []
    },
    reducers: {

        addtoCart: (state, action) => {
            console.log(action.payload.SelectProduct)
            state.cart.push(action.payload.SelectProduct)

        },

        PluseCount: (state, action) => {
            console.log('dasasds', action.payload);
            const findIndex = state.cart.findIndex(item => item.id === action.payload.id)
            const item = [...state.cart]
            item[findIndex]
            state.cart = item
            console.log(item);
            


        },
    

        removeFromCart: (state, action) => {
            state.cart.splice(action.payload.index, 1)
        },



    }
})

export default cartSlice.reducer;
export const { addtoCart, removeFromCart, PluseCount } = cartSlice.actions;