import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/redux/store/authSlice";
import productReducer from "@/redux/store/productSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: authReducer,
      product: productReducer,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
