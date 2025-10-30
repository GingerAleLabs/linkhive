import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  linksByCategory: {} //start empty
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

            state.linksByCategory[category].unshift(link); //add the new link as the first element of the array
        },

        removeLink: (state, action) => {
            const { category, id } = action.payload;

            if(state.linksByCategory[category]) {
                state.linksByCategory[category] = state.linksByCategory[category].filter(
                    (link) => link.id !== id
                );
            }

            //if there are no links left, I'll delete the whole category
            if(state.linksByCategory[category].length == 0){
                delete state.linksByCategory[category];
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
