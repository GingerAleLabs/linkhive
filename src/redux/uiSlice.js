import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  openCategory: '' //no specific category is shown on start => show all categories
};

const uiSlice = createSlice({
  
	name: "ui",
  
	initialState,
  
	reducers: {

    setOpenCategory: (state, action) => {
      const category = action.payload;
      state.openCategory = category;
    }
  },
});

export const { setOpenCategory } = uiSlice.actions;
export default uiSlice.reducer;
