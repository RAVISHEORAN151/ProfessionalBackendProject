import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    user: null,
    isAuthed: false,
}

const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
        setCredentials: (state, action) => {
            state.user = action.payload;
            state.isAuthed = true;
        },

        setUser: (state, action) => {
            state.user = action.payload;
            state.isAuthed = Boolean(action.payload)
        },

        logout: (state) => {
            state.user = null;
            state.isAuthed = false;
        }
    }
});

export const {
    setCredentials,
    setUser,
    logout,
} = authSlice.actions;

export default authSlice.reducer;