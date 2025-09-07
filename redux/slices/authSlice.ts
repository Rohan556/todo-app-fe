import { createSlice } from "@reduxjs/toolkit";

const AuthSlice = createSlice({
  name: "auth",
  initialState: {
    token: "",
  },
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
    },
    resetToken: (state) => {
      state.token = "";
    },
  },
});

export const { setToken, resetToken } = AuthSlice.actions;

export default AuthSlice.reducer;
