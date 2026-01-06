import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    value: [],
  }

 const loggedInUserSlice = createSlice({
    name:'loggedInUser',
    initialState,
    reducers: {
        addLoggedInUser : (state,action)=>{
            state.value = action.payload
        },
        removeUser : (state,action)=>{
            state.value = []
        }
    }
})

export const { addLoggedInUser,removeUser } = loggedInUserSlice.actions
export default loggedInUserSlice.reducer