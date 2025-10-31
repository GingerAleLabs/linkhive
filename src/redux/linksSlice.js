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
            if(state.linksByCategory[category].length === 0){
                delete state.linksByCategory[category];
            }
        },

        editLink: (state, action) => {

            const { id, oldCategory, newCategory, notes } = action.payload;

            const oldLinks = state.linksByCategory[oldCategory];
            if (!oldLinks) return;

            const linkIndex = oldLinks.findIndex(l => l.id === id);
            if (linkIndex === -1) return;

            const link = oldLinks[linkIndex];

            // Update editable fields
            link.notes = notes;

            // If category changed, move the link
            if (oldCategory !== newCategory) {
                // Remove from old category
                oldLinks.splice(linkIndex, 1);

                // Delete old category if now empty
                if (oldLinks.length === 0) {
                delete state.linksByCategory[oldCategory];
                }

                // Create new category if needed
                if (!state.linksByCategory[newCategory]) {
                state.linksByCategory[newCategory] = [];
                }

                // Add the link to the new category
                state.linksByCategory[newCategory].unshift(link);
            }
        },

        // Delete an entire category and all of its links
        deleteCategory: (state, action) => {
            const { category } = action.payload;
            if (state.linksByCategory[category]) {
                delete state.linksByCategory[category];
            }
        },

        // Rename a category (move all links to the new category name)
        renameCategory: (state, action) => {
            const { oldCategory, newCategory } = action.payload;

            if (!state.linksByCategory[oldCategory]) return; //olCategory should not exist without links

            // Move links under the new category name
            state.linksByCategory[newCategory] = state.linksByCategory[oldCategory];
            delete state.linksByCategory[oldCategory];
        }

  }
});

export const { addLink, removeLink, editLink, deleteCategory, renameCategory } = linksSlice.actions;
export default linksSlice.reducer;
