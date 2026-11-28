import { createSlice } from "@reduxjs/toolkit";

interface initialStateType {
  status: boolean;
}

const initialState: initialStateType = {
  status: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    userSession(state, action) {
      state.status = action.payload;
    },
  },
});

export default authSlice.reducer;
export const { userSession } = authSlice.actions;
