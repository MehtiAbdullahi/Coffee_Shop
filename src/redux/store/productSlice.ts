import { ProductsType } from "@/types/products";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ProductState {
  product: Partial<ProductsType>;
  thumbnail?: File | null;
  images: File[];
  thumbnailUrl: string;
  imagesUrl: string[];
}

const initialState: ProductState = {
  product: {},
  thumbnail: null,
  images: [],
  thumbnailUrl: "",
  imagesUrl: [],
};

const ProductSlice = createSlice({
  name: "editProduct",
  initialState,
  reducers: {
    addProduct(state, action: PayloadAction<Partial<ProductsType>>) {
      state.product = {
        ...state.product,
        ...action.payload,
      };
    },

    setThumbnail(state, action: PayloadAction<File | null>) {
      state.thumbnail = action.payload;
    },

    setImages(state, action: PayloadAction<File[]>) {
      state.images = action.payload;
    },

    setThumbnailUrl(state, action: PayloadAction<string>) {
      state.thumbnailUrl = action.payload;
    },

    setImageUrl(state, action: PayloadAction<string[]>) {
      state.imagesUrl = action.payload;
    },

    resetProduct() {
      return initialState;
    },
  },
});

export default ProductSlice.reducer;
export const {
  addProduct,
  setThumbnail,
  setImages,
  setThumbnailUrl,
  setImageUrl,
  resetProduct,
} = ProductSlice.actions;
