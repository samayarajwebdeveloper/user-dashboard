import { createSlice } from "@reduxjs/toolkit";

const saveAuth = localStorage.getItem("auth")
console.log("save auth",saveAuth);


// const initialState ={
    
// }

const authSlice = createSlice({
    name: "auth",
    initialState:  {
        isAuthenticated: false,
        user: null
    },

    reducers: {
        loginSuccess: (state, action)=>{
            console.log("state:",state);
            console.log("action:",action);
            state.isAuthenticated = true;
            state.user = action.payload;

            // localStorage.setItem("auth", isAuthenticated)
            // localStorage.setItem("user",JSON.stringify(user.payload))
            localStorage.setItem("auth",JSON.stringify(
                {
                isAuthenticated:true,
                user:action.payload
            }
            ))
            
            
        },

        logout:(state)=>{
            // state.isAuthenticated = false;
            // state.user = null;
            localStorage.removeItem("auth");
        }
    }
})

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
