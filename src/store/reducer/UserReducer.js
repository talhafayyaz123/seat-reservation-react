import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
};

export const userReducer = createSlice({
  name: "UserReducer",
  initialState,
  reducers: {
    logInUser: (state, action) => {
      state.user = action.payload;
    },
    logOutUser: (state) => {
      state.user = null;
    },
  },
});

export const { logInUser, logOutUser } = userReducer.actions;
