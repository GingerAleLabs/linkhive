import { createSlice } from "@reduxjs/toolkit";
import { createLink } from "../model/linkCrud";
import getLinksFromLocalStorage from "../model/hydrate"

const initialState = {
  linksByCategory: getLinksFromLocalStorage()
};

const linksSlice = createSlice({
  
	name: "links",
  
	initialState,
  
	reducers: {

    addLink: (state, action) => {
      const { category, link} = action.payload;

			//create a new category if it doesn't exist
      if (!state.linksByCategory[category]) {
        state.linksByCategory[category] = [];
      }
      state.linksByCategory[category].push(link);
    },

    removeLink: (state, action) => {
      const { category, id } = action.payload;
      if (state.linksByCategory[category]) {
        state.linksByCategory[category] = state.linksByCategory[category].filter(
          (link) => link.id !== id
        );
      }
    },

    editLink: (state, action) => {
      const { category, id, updates } = action.payload;
      const link = state.linksByCategory[category]?.find((l) => l.id === id);
      if (link) Object.assign(link, updates);
    }

  },
});

export const { addLink, removeLink, editLink } = linksSlice.actions;
export default linksSlice.reducer;
