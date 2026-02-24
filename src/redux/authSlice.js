import { createSlice } from "@reduxjs/toolkit";

const authSaved = JSON.parse(localStorage.getItem("auth"));
const initialState = {
  isAuthenticated: authSaved?.isAuthenticated || false,
  isLoading: true,
  user: authSaved?.user || null
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthState(state, action) {
      state.isAuthenticated = action.payload.isAuthenticated;
      state.isLoading = action.payload.isLoading;
      state.user = action.payload.user;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.user = null;
    }
  }
});

export const { setAuthState, logout } = authSlice.actions;

export default authSlice.reducer;
