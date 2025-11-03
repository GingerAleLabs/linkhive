import CategorySelect from "./utils/CategorySelect";
import { useState, useRef, useEffect } from "react";
import normalizeUrl from "./utils/normalizeUrl";

function EditLink({url, thumb, oldCategory="", oldNotes="", onSave, onCancel}){

    //Note textarea -------------------------------
    const [note, setNote] = useState(oldNotes);
    const textAreaRef = useRef(null);

    useEffect(() => { //make it preselected on load for easy deletion of the default content
        if (textAreaRef.current && note) {
            textAreaRef.current.focus();
            textAreaRef.current.select(); // selects all text
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); /* I only want this to run on mount */

    const handleNoteChange = (e) =>{
        setNote(e.target.value)
    }
    //----------------------------------------------


    //Category select ------------------------------
    const [category, setCategory] = useState(oldCategory);

    const onSelect = (selectedCategory) => {
        setCategory(selectedCategory)
    }
    //-----------------------------------------------

    //Form handling ---------------------------------
    const getIsFormValid = () => {
        const isValid =
        note !== "" & category !== "";
        //console.log(isValid ? "Form is valid" : "form is not valid");
        return isValid;
    };

    const handleSubmit = (e) => {
        try{
            onSave({'newNotes':note, 'newCategory':category})
        }
        catch (exc){
            console.log(exc);
        }
        finally{
            e.preventDefault();
        }
    }
    //-----------------------------------------------

    return(
        <>
            
            <div className="p-4 rounded-xl shadow flex flex-col gap-4 bg-translucentOpaque w-full md:max-w-2xl mt-3">
                <form onSubmit={handleSubmit} >
                    <div className="flex flex-col items-center md:flex-row md:items-center gap-4 p-3">

                        <div className="w-full h-full md:w-44 md:h-44 overflow-hidden rounded bg-white flex-shrink-0">
                            <img 
                                src={thumb} alt={url}
                                className="w-full h-full object-cover" 
                            />
                        </div>

                        <div className="flex flex-col w-full md:flex-grow gap-2 justify-center">

                            <a 
                                target="_blank" rel="noreferrer" href={normalizeUrl(url)} 
                                className="text-md md:text-lg line-clamp-1 ">
                                {url}
                            </a>
                            
                            <textarea
                                ref={textAreaRef}
                                value={note}
                                onChange={handleNoteChange}
                                rows={3}
                                className="w-full p-2 border rounded text-textColor"
                            />

                            <CategorySelect selectedCategory={category} onSelect={onSelect} />
                        </div>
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

export default EditLink