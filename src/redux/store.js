import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import { ordersApi } from "./ordersApi";

const store = configureStore({
  reducer: {
    auth: authReducer,
    [ordersApi.reducerPath]: ordersApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(ordersApi.middleware)
});
export default store;
