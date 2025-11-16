import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import UserApi from "../../services/Login"

const initialState = {
    isLogin: false,
    User: [],
    error: ''
}

const fetchUser = createAsyncThunk(
    'User/GetUser',
    async () => {
        const responsve = await UserApi.get('/UserLogin')
        localStorage.setItem("user" , JSON.stringify(responsve.data))
        return (await responsve).data
    }
)

const UserSlice = createSlice({
    name: 'users',
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchUser.pending, (state) => {
            state.isLogin = true
        }),
            builder.addCase(fetchUser.fulfilled, (state, action) => {
                state.isLogin = false
                state.User = action.payload
                state.error = ''
            }),
            builder.addCase(fetchUser.rejected, (state, action) => {
                state.isLogin = true
                
            })
    }
})

export default UserSlice.reducer
export {fetchUser}