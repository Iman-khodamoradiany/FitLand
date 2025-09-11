import { createSlice } from "@reduxjs/toolkit";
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
        
        PluseCount: (state , action) => {
            const HasItem = state.cart.find(item => item.id == action.payload.SelectProduct.id)
            HasItem.count ++ 
            console.log(HasItem.count)
        },

        removeFromCart: (state, action) => {
            state.cart.splice(action.payload.index, 1)
        },

        // removeFromCart : (state ,action) => {
        //     state.cart =state.cart.filter(x => x.id !== action.payload.id)
        // }


    }
})

export default cartSlice.reducer;
export const { addtoCart, removeFromCart,PluseCount } = cartSlice.actions;