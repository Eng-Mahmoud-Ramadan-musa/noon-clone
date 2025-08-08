import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CategoryState {
  categories: [] | null;
}

const initialState: CategoryState = {
  categories: null,
};

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    setCategories: (state, action: PayloadAction<[]>) => {
      state.categories = action.payload;
      
    },
  },
});

export const { setCategories } = categorySlice.actions;
export default categorySlice.reducer;