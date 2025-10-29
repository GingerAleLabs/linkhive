import CategorySelect from "./utils/CategorySelect";
import { useState, useRef, useEffect } from "react";
import normalizeUrl from "./utils/normalizeUrl";

function AddLinkStateAddingLink({url, thumb, title, categories, metaInputComplete, backToStart}){
    
    //Note textarea -------------------------------
    const [note, setNote] = useState(title);
    const textAreaRef = useRef(null);

    useEffect(() => { //make it preselected on load for easy deletion of the default content
        if (textAreaRef.current && note) {
            textAreaRef.current.focus();
            textAreaRef.current.select(); // selects all text
        }
    }, []);

    const handleNoteChange = (e) =>{
        setNote(e.target.value)
    }
    //----------------------------------------------


    //Category select ------------------------------
    const [category, setCategory] = useState("");

    const onSelect = (selectedCategory) => {
        console.log("You picked " + selectedCategory + ", great choice!")
        setCategory(selectedCategory)
    }
    //-----------------------------------------------

    //Form handling ---------------------------------
    const getIsFormValid = () => {
        const isValid =
        note != "" & category != "";
        //console.log(isValid ? "Form is valid" : "form is not valid");
        return isValid;
    };

    const handleSubmit = (e) => {
        try{
            console.log("All done here");
            metaInputComplete(note, category)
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
                    <div className="flex gap-4 items-center p-3">

                        <div className="w-44 h-44 overflow-hidden rounded bg-white flex-shrink-0">
                            <img 
                                src={thumb} alt={title}
                                className="w-full h-full object-cover" 
                            />
                        </div>

                        <div className="flex flex-col justify-center flex-grow">

                            <a 
                                target="_blank" href={normalizeUrl(url)} 
                                className="mb-2 hover:text-logoOrange text-textColor text-md lg:text-lg line-clamp-1 ">
                                {url}
                            </a>
                            
                            <textarea
                                ref={textAreaRef}
                                value={note}
                                onChange={handleNoteChange}
                                rows={3}
                                className="w-full p-2 mb-2 border rounded text-textColor"
                            />
                            <CategorySelect categories={categories} selectedCategory={category} onSelect={onSelect} />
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
                            onClick={backToStart}>
                            Back
                        </button>
                    </div>
                </form>
            </div>
            
        </>
    )
}

export default AddLinkStateAddingLink