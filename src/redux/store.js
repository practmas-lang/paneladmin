import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import { ordersApi } from "./ordersApi";
import { productsApi } from "./productApi";

const store = configureStore({
  reducer: {
    auth: authReducer,
    [ordersApi.reducerPath]: ordersApi.reducer,
    [productsApi.reducerPath]: productsApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(ordersApi.middleware, productsApi.middleware)
});
export default store;
