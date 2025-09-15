/* This code snippet is defining a Redux slice using the `createSlice` function from the
`@reduxjs/toolkit` package in JavaScript. */

import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        name: "cart",
        initialState: {
            cart: [
                {
                    id: 1,
                    name: 'Item A',
                    Price: 10000,   
                    quantity: 2,

                },
                {
                    id: 2,
                    name: 'Item B',
                    Price: 20000,
                    quantity: 1,
                }
            ],
        },
    },
    reducers: {
        addItem: (state, action) => {
            state.cart.push(action.payload);
        },
        updateQuantity: (state, action) => {
            const { id, quantity } = action.payload;
            const item = state.cart.find(item => item.id === id);
            if (item) item.quantity = quantity;
        },

    }
});

export const { addItem, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;

