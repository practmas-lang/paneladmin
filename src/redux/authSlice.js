import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  login: "true"
};
const authSlice = createSlice({
  initialState,
  name: "auth",
  reducers: {
    login() {
      console.log("logn");
    }
  }
});

export const { login } = authSlice.actions;

export default authSlice.reducer;
