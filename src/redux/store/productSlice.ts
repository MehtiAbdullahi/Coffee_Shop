import { ProductsType } from "@/types/products";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface initialStateType {
  product: ProductsType;
}

const initialState: initialStateType = {
  product: {},
};

const ProductSlice = createSlice({
  name: "editProduct",
  initialState,
  reducers: {
    addProduct(state, action: PayloadAction<ProductsType>) {
      state.product = {
        ...state.product,
        ...action.payload,
      };
    },
  },
});

export default ProductSlice.reducer;
export const { addProduct } = ProductSlice.actions;
