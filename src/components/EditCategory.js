import { useState} from "react";
import { useSelector } from "react-redux";

function EditCategory({oldCategory, onSave, onCancel}){

    const linksByCategory = useSelector((state) => state.links.linksByCategory);

    const [category, setCategory] = useState(oldCategory);

    const handleCategoryChange = (e) => {
        setCategory(e.target.value);
    }
    
    const isNewCategoryEmpty = () => {
        return category === "";
    }

    const categoryAlreadyExists = () => {
        return linksByCategory[category];
    }

    const CategoryErrorMessage = () => {
        return (
            (isNewCategoryEmpty()) ?
                <p className="field-error">Please insert a new category name</p> : 
                (category !== oldCategory && categoryAlreadyExists()) ?
                    <p className="field-error">The category {category} already exists</p> : ''
        );
    };

    //Form handling ---------------------------------
    const getIsFormValid = () => {
        const valid = !isNewCategoryEmpty() && !categoryAlreadyExists();
        //console.log("is form valid? "+valid);
        return valid;
    };

    const handleSubmit = (e) => {

        if(category === oldCategory){
            onCancel();
        }
        else{
            try{
                //console.log("Saving new cat name: "+category)
                onSave({'newCategory':category})
            }
            catch (exc){
                console.log(exc);
            }
            finally{
                e.preventDefault();
            }
        }
    }
    //-----------------------------------------------

    return(
        <>
            
            <div className="p-4 rounded-xl shadow flex flex-col gap-4 bg-translucentOpaque w-full md:w-96 md:max-w-2xl mt-3">
                <form onSubmit={handleSubmit} >
                    <div>
                        <label>New category name</label>
                        <input type="text" value={category}  onChange={handleCategoryChange}/>
                        <CategoryErrorMessage/>
                    </div>

                    {/* Buttons section */}
                    <div className="flex justify-end gap-3 pt-3 pr-3">
                        <button 
                            type="submit" disabled={!getIsFormValid()}
                            className="bg-logoYellow text-white px-4 py-2 rounded hover:bg-logoOrange">
                            Save
                        </button>
                        <button 
                            type="button"
                            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-logoOrange"
                            onClick={onCancel}>
                            Back
                        </button>
                    </div>
                </form>
            </div>
            
        </>
    )
}

export default EditCategory